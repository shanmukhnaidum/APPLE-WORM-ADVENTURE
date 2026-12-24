from rest_framework import serializers
from .models import PlayerProgress


class PlayerProgressSerializer(serializers.ModelSerializer):

    level_number = serializers.IntegerField(
        source='level.level_number',
        read_only=True
    )

    level_title = serializers.CharField(
        source='level.title',
        read_only=True
    )

    class Meta:
        model = PlayerProgress
        fields = [
            'id',
            'level',
            'level_number',
            'level_title',
            'is_completed',
            'best_score',
            'best_moves',
            'stars',
            'completed_at'
        ]

        read_only_fields = [
            'user',
            'is_completed',
            'best_score',
            'best_moves',
            'stars',
            'completed_at'
        ]