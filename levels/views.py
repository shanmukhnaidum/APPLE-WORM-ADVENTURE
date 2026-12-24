from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Level
from progress.models import PlayerProgress
from .serializers import LevelSerializer
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from django.conf import settings


class LevelListView(generics.ListAPIView):

    serializer_class = LevelSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Level.objects.filter(
            is_active=True
        ).order_by('level_number')

    def list(self, request, *args, **kwargs):

        queryset = self.get_queryset()

        completed_levels = set(
            PlayerProgress.objects.filter(
                user=request.user,
                is_completed=True
            ).values_list('level__level_number', flat=True)
        )
        progress_by_level = {
            progress.level.level_number: progress.stars
            for progress in PlayerProgress.objects.filter(
                user=request.user
            ).select_related('level')
        }

        first_level = queryset.values_list(
            'level_number', flat=True
        ).first()

        unlocked_level = max(
            completed_levels,
            default=(first_level - 1 if first_level else 0)
        ) + 1

        serializer = self.get_serializer(
            queryset,
            many=True
        )

        data = serializer.data

        for level in data:
          level_number = level['level_number']

          level['is_completed'] = level_number in completed_levels
          level['is_unlocked'] = level_number <= unlocked_level
          level['stars'] = progress_by_level.get(level_number, 0)

        return Response(data)




class LevelDetailView(generics.RetrieveAPIView):

    queryset = Level.objects.filter(is_active=True)
    serializer_class = LevelSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):

        level = super().get_object()

        preview_mode = (
            self.request.query_params.get('preview') == 'true'
        )

        if settings.DEBUG and preview_mode:
            return level

        completed_levels = set(
            PlayerProgress.objects.filter(
                user=self.request.user,
                is_completed=True
            ).values_list('level__level_number', flat=True)
        )

        first_level = Level.objects.filter(
            is_active=True
        ).order_by('level_number').values_list(
            'level_number', flat=True
        ).first()

        unlocked_level = max(
            completed_levels,
            default=(first_level - 1 if first_level else 0)
        ) + 1

        if level.level_number > unlocked_level:
            raise PermissionDenied(
                'Complete the previous level to unlock this level.'
            )

        return level