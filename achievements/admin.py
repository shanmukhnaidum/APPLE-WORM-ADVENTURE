from django.contrib import admin
from .models import Achievement, PlayerAchievement


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'requirement_type',
        'requirement_value',
        'reward_coins',
        'is_active'
    )

    list_filter = ('is_active', 'requirement_type')
    search_fields = ('name', 'description')


@admin.register(PlayerAchievement)
class PlayerAchievementAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'user',
        'achievement',
        'unlocked_at'
    )

    list_filter = ('achievement',)
    search_fields = ('user__username', 'achievement__name')