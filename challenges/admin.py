from django.contrib import admin
from .models import DailyChallenge, PlayerChallenge


@admin.register(DailyChallenge)
class DailyChallengeAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'title',
        'difficulty',
        'challenge_type',
        'target_value',
        'reward_coins',
        'challenge_date',
        'is_active'
    )

    list_filter = (
        'difficulty',
        'challenge_date',
        'is_active'
    )

    search_fields = (
        'title',
        'description'
    )

    ordering = ('challenge_date',)


@admin.register(PlayerChallenge)
class PlayerChallengeAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'challenge',
        'current_value',
        'status',
        'completed_at'
    )

    list_filter = (
        'status',
        'challenge__difficulty'
    )

    search_fields = (
        'user__username',
        'challenge__title'
    )