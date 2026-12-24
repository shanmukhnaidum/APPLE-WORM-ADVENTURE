from rest_framework import serializers
from .models import AdReward


class AdRewardSerializer(serializers.ModelSerializer):

    class Meta:
        model = AdReward
        fields = [
            'id',
            'reward_type',
            'status',
            'reward_amount',
            'ad_event_id',
            'game_session_id',
            'created_at',
            'verified_at',
            'granted_at',
        ]
        read_only_fields = fields