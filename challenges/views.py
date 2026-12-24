from django.utils import timezone

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import DailyChallenge
from .serializers import DailyChallengeSerializer


class DailyChallengeListView(generics.ListAPIView):

    serializer_class = DailyChallengeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        today = timezone.localdate()

        return DailyChallenge.objects.filter(
            challenge_date=today,
            is_active=True
        ).order_by('id')