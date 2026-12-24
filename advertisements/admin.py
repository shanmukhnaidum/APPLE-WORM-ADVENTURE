from django.contrib import admin
from .models import AdReward


@admin.register(AdReward)
class AdRewardAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'reward_type',
        'reward_amount',
        'status',
        'ad_event_id',
        'created_at',
    )

    list_filter = (
        'reward_type',
        'status',
        'created_at',
    )

    search_fields = (
        'user__username',
        'ad_event_id',
        'game_session_id',
    )

    readonly_fields = (
        'created_at',
        'verified_at',
        'granted_at',
    )