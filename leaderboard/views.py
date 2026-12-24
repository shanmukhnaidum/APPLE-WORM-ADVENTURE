from django.contrib.auth import get_user_model
from django.db.models import Count, Sum, Q, Value
from django.db.models.functions import Coalesce

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .serializers import LeaderboardSerializer

User = get_user_model()


class LeaderboardListView(generics.ListAPIView):

    serializer_class = LeaderboardSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return User.objects.annotate(

            completed_levels=Count(
                'game_progress',
                filter=Q(game_progress__is_completed=True)
            ),

            total_stars=Coalesce(
                Sum(
                    'game_progress__stars',
                    filter=Q(game_progress__is_completed=True)
                ),
                Value(0)
            ),

            total_score=Coalesce(
                Sum(
                    'game_progress__best_score',
                    filter=Q(game_progress__is_completed=True)
                ),
                Value(0)
            )

        ).order_by(
            '-total_score',
            '-total_stars',
            '-completed_levels',
            'username'
        )

    def list(self, request, *args, **kwargs):

        queryset = self.get_queryset()

        serializer = self.get_serializer(queryset, many=True)

        leaderboard_data = serializer.data

        for index, player in enumerate(leaderboard_data, start=1):
            player['rank'] = index

        return Response(leaderboard_data)