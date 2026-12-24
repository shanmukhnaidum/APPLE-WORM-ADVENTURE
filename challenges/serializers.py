from rest_framework import serializers
from .models import DailyChallenge, PlayerChallenge


class DailyChallengeSerializer(serializers.ModelSerializer):

    is_completed = serializers.SerializerMethodField()
    current_value = serializers.SerializerMethodField()
    player_status = serializers.SerializerMethodField()

    class Meta:
        model = DailyChallenge
        fields = [
            'id',
            'title',
            'description',
            'difficulty',
            'challenge_type',
            'target_value',
            'reward_coins',
            'challenge_date',
            'is_completed',
            'current_value',
            'player_status'
        ]

    def get_player_challenge(self, obj):
        user = self.context['request'].user

        return PlayerChallenge.objects.filter(
            user=user,
            challenge=obj
        ).first()

    def get_is_completed(self, obj):
        player_challenge = self.get_player_challenge(obj)

        return (
            player_challenge is not None
            and player_challenge.status == 'COMPLETED'
        )

    def get_current_value(self, obj):
        player_challenge = self.get_player_challenge(obj)

        return player_challenge.current_value if player_challenge else 0

    def get_player_status(self, obj):
        player_challenge = self.get_player_challenge(obj)

        return player_challenge.status if player_challenge else 'NOT_STARTED'