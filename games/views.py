from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import GameHistory
from .serializers import GameHistorySerializer


class GameHistoryListView(generics.ListAPIView):

    serializer_class = GameHistorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return GameHistory.objects.filter(
            user=self.request.user
        ).select_related('level').order_by('-played_at')