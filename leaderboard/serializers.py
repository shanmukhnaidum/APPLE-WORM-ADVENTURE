from rest_framework import serializers
from accounts.models import User


class LeaderboardSerializer(serializers.ModelSerializer):

    completed_levels = serializers.IntegerField(read_only=True)
    total_stars = serializers.IntegerField(read_only=True)
    total_score = serializers.IntegerField(read_only=True)
    rank = serializers.IntegerField(read_only=True)

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'completed_levels',
            'total_stars',
            'total_score',
            'rank'
        ]