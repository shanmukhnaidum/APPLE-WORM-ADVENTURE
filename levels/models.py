from django.db import models


class Level(models.Model):

    DIFFICULTY_CHOICES = [
        ('EASY', 'Easy'),
        ('MEDIUM', 'Medium'),
        ('HARD', 'Hard'),
        ('EXPERT', 'Expert'),
    ]

    level_number = models.PositiveIntegerField(unique=True)

    title = models.CharField(max_length=100)

    difficulty = models.CharField(
        max_length=20,
        choices=DIFFICULTY_CHOICES,
        default='EASY'
    )
    world = models.CharField(
        max_length=50,
        default='Green Meadows'
    )

    grid_rows = models.PositiveIntegerField(default=10)

    grid_columns = models.PositiveIntegerField(default=10)

    level_data = models.JSONField()

    target_score = models.PositiveIntegerField(default=100)

    move_limit = models.PositiveIntegerField(default=30)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Level {self.level_number} - {self.title}"

    class Meta:
        ordering = ['level_number']