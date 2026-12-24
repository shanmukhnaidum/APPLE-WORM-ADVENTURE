from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.db import transaction

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response

from levels.models import Level
from games.models import GameHistory
from achievements.services import check_and_unlock_achievements
from challenges.services import update_daily_challenge_progress

from .models import PlayerProgress
from .serializers import PlayerProgressSerializer


# Get logged-in player's progress
class PlayerProgressListView(generics.ListAPIView):

    serializer_class = PlayerProgressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return PlayerProgress.objects.filter(
            user=self.request.user
        ).select_related('level')


# Save completed level, game history, achievements and daily challenges
class CompleteLevelView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        level_id = request.data.get('level_id')
        score = request.data.get('score')
        moves = request.data.get('moves')
        apples_collected = request.data.get('apples_collected', 0)

        if level_id is None or score is None or moves is None:

            return Response(
                {'error': 'Level ID, score and moves are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            score = int(score)
            moves = int(moves)
            apples_collected = int(apples_collected)

            if score < 0 or moves <= 0 or apples_collected < 0:
                raise ValueError

        except (TypeError, ValueError):

            return Response(
                {'error': 'Invalid score, moves or apples collected.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        level = get_object_or_404(
            Level,
            id=level_id,
            is_active=True
        )

        if score > level.target_score:

            return Response(
                {'error': 'Submitted score exceeds the level target.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Calculate earned stars
        stars = 3 if moves <= 10 else 2 if moves <= 20 else 1

        # Save progress, history, achievements and challenges together
        with transaction.atomic():

            progress, created = PlayerProgress.objects.get_or_create(
                user=request.user,
                level=level
            )

            # Store previous completion and star information
            was_completed = progress.is_completed
            previous_stars = progress.stars

            progress.is_completed = True

            progress.best_score = max(
                progress.best_score,
                score
            )

            if progress.best_moves == 0:
                progress.best_moves = moves
            else:
                progress.best_moves = min(
                    progress.best_moves,
                    moves
                )

            progress.stars = max(
                progress.stars,
                stars
            )

            progress.completed_at = timezone.now()

            progress.save()

            # Create game history for this attempt
            history = GameHistory.objects.create(
                user=request.user,
                level=level,
                score=score,
                moves=moves,
                stars=stars,
                status='COMPLETED',
                apples_collected=apples_collected
            )

            # Check and unlock achievements
            unlocked_achievements = check_and_unlock_achievements(
                request.user
            )

            # Update daily challenge progress
            completed_challenges = []

            # Count a level only on its first completion
            if not was_completed:

                completed_challenges.extend(
                    update_daily_challenge_progress(
                        request.user,
                        'complete_levels',
                        1
                    )
                )
            if apples_collected > 0:
                completed_challenges.extend(
                    update_daily_challenge_progress(
                        request.user,
                        'collect_apples',
                        apples_collected
                    )
                )

            # Add only newly earned best stars for this level
            newly_earned_stars = max(
                0,
                progress.stars - previous_stars
            )

            if newly_earned_stars > 0:

                completed_challenges.extend(
                    update_daily_challenge_progress(
                        request.user,
                        'earn_stars',
                        newly_earned_stars
                    )
        )

        progress_serializer = PlayerProgressSerializer(progress)

        return Response(
            {
                'message': 'Level completed, game history saved, achievements and daily challenges updated successfully!',

                'progress': progress_serializer.data,

                'game_history': {
                    'id': history.id,
                    'level_number': level.level_number,
                    'level_title': level.title,
                    'score': history.score,
                    'moves': history.moves,
                    'stars': history.stars,
                    'status': history.status,
                    'played_at': history.played_at
                },

                'unlocked_achievements': unlocked_achievements,

                'completed_daily_challenges': completed_challenges
            },
            status=status.HTTP_200_OK
        )