from rest_framework import serializers
from .models import GameHistory


class GameHistorySerializer(serializers.ModelSerializer):

    level_number = serializers.IntegerField(
        source='level.level_number',
        read_only=True
    )

    level_title = serializers.CharField(
        source='level.title',
        read_only=True
    )

    class Meta:
        model = GameHistory

        fields = [
            'id',
            'level',
            'level_number',
            'level_title',
            'score',
            'moves',
            'stars',
            'status',
            'played_at'
        ]

        read_only_fields = fields