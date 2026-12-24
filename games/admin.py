from django.contrib import admin
from .models import GameHistory


@admin.register(GameHistory)
class GameHistoryAdmin(admin.ModelAdmin):

    list_display = (
        'user',
        'level',
        'score',
        'moves',
        'stars',
        'status',
        'played_at'
    )

    list_filter = ('status', 'played_at')

    search_fields = ('user__username', 'level__title')

    ordering = ('-played_at',)