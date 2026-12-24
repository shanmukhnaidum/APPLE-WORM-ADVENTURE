from django.db.models import Count, Sum, Q, F, Value
from django.db.models.functions import Coalesce

from .models import Achievement, PlayerAchievement
from progress.models import PlayerProgress


def check_and_unlock_achievements(user):

    # Calculate the player's completed levels and total stars.
    player_stats = PlayerProgress.objects.filter(
        user=user
    ).aggregate(
        completed_levels=Count(
            'id',
            filter=Q(is_completed=True)
        ),
        total_stars=Coalesce(
            Sum('stars', filter=Q(is_completed=True)),
            Value(0)
        )
    )

    stats = {
        'completed_levels': player_stats['completed_levels'],
        'total_stars': player_stats['total_stars']
    }

    unlocked_achievements = []

    # Check every active achievement.
    achievements = Achievement.objects.filter(is_active=True)

    for achievement in achievements:

        current_value = stats.get(achievement.requirement_type)

        if current_value is None:
            continue

        if current_value >= achievement.requirement_value:

            player_achievement, created = PlayerAchievement.objects.get_or_create(
                user=user,
                achievement=achievement
            )

            # Give coins only when the achievement is unlocked for the first time.
            if created and achievement.reward_coins > 0:

                type(user).objects.filter(
                    pk=user.pk
                ).update(
                    total_coins=F('total_coins') + achievement.reward_coins
                )

            if created:
                unlocked_achievements.append({
                    'id': achievement.id,
                    'name': achievement.name,
                    'reward_coins': achievement.reward_coins,
                    'unlocked_at': player_achievement.unlocked_at
                })

    return unlocked_achievements