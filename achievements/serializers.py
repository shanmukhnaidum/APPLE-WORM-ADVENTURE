from rest_framework import serializers
from .models import Achievement, PlayerAchievement


class AchievementSerializer(serializers.ModelSerializer):

    is_unlocked = serializers.SerializerMethodField()
    unlocked_at = serializers.SerializerMethodField()

    class Meta:
        model = Achievement
        fields = [
            'id',
            'name',
            'description',
            'icon',
            'requirement_type',
            'requirement_value',
            'reward_coins',
            'is_unlocked',
            'unlocked_at'
        ]

    def get_is_unlocked(self, obj):
        user = self.context['request'].user

        return PlayerAchievement.objects.filter(
            user=user,
            achievement=obj
        ).exists()

    def get_unlocked_at(self, obj):
        user = self.context['request'].user

        player_achievement = PlayerAchievement.objects.filter(
            user=user,
            achievement=obj
        ).first()

        if player_achievement:
            return player_achievement.unlocked_at

        return None