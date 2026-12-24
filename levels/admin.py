from django.contrib import admin
from .models import Level


@admin.register(Level)
class LevelAdmin(admin.ModelAdmin):

    list_display = (
        'level_number',
        'title',
        'difficulty',
        'target_score',
        'move_limit',
        'is_active'
    )

    list_filter = ('difficulty', 'is_active')

    search_fields = ('title',)

    ordering = ('level_number',)