from django.db import models
from django.conf import settings
from levels.models import Level


class PlayerProgress(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='game_progress'
    )

    level = models.ForeignKey(
        Level,
        on_delete=models.CASCADE,
        related_name='player_progress'
    )

    is_completed = models.BooleanField(default=False)

    best_score = models.PositiveIntegerField(default=0)

    best_moves = models.PositiveIntegerField(default=0)

    stars = models.PositiveIntegerField(default=0)

    completed_at = models.DateTimeField(
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:

        unique_together = ('user', 'level')

        ordering = ['level__level_number']

    def __str__(self):

        return f"{self.user.username} - {self.level.title}"