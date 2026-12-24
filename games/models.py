from django.db import models
from django.conf import settings
from levels.models import Level


class GameHistory(models.Model):

    STATUS_CHOICES = [
        ('COMPLETED', 'Completed'),
        ('FAILED', 'Failed'),
        ('ABANDONED', 'Abandoned'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='game_history'
    )

    level = models.ForeignKey(
        Level,
        on_delete=models.CASCADE,
        related_name='game_history'
    )

    score = models.PositiveIntegerField(default=0)

    moves = models.PositiveIntegerField(default=0)

    stars = models.PositiveIntegerField(default=0)
    apples_collected = models.PositiveIntegerField(default=0)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='COMPLETED'
    )

    played_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - Level {self.level.level_number}"

    class Meta:
        ordering = ['-played_at']
        verbose_name = 'Game History'
        verbose_name_plural = 'Game History'