from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Achievement
from .serializers import AchievementSerializer


class AchievementListView(generics.ListAPIView):

    serializer_class = AchievementSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Achievement.objects.filter(
            is_active=True
        ).order_by('id')