from django.db import transaction
from django.utils import timezone

from .models import DailyChallenge, PlayerChallenge
from wallet.services import credit_coins


def update_daily_challenge_progress(user, challenge_type, amount=1):

    if amount <= 0:
        return []

    today = timezone.localdate()

    completed_challenges = []

    challenges = DailyChallenge.objects.filter(
        challenge_date=today,
        challenge_type=challenge_type,
        is_active=True
    )

    with transaction.atomic():

        for challenge in challenges:

            player_challenge, created = PlayerChallenge.objects.get_or_create(
                user=user,
                challenge=challenge
            )

            player_challenge = PlayerChallenge.objects.select_for_update().get(
                id=player_challenge.id
            )

            # Prevent duplicate rewards
            if player_challenge.status == 'COMPLETED':
                continue

            # Update progress without exceeding target
            player_challenge.current_value = min(
                player_challenge.current_value + amount,
                challenge.target_value
            )

            if player_challenge.current_value >= challenge.target_value:

                player_challenge.status = 'COMPLETED'
                player_challenge.completed_at = timezone.now()

                # Award coins exactly once
                credit_coins(
                    user=user,
                    amount=challenge.reward_coins,
                    source='DAILY_CHALLENGE',
                    description=f'Daily Challenge completed: {challenge.title}'
                )

                completed_challenges.append({
                    'id': challenge.id,
                    'title': challenge.title,
                    'reward_coins': challenge.reward_coins
                })

            else:

                player_challenge.status = 'IN_PROGRESS'

            player_challenge.save(
                update_fields=[
                    'current_value',
                    'status',
                    'completed_at'
                ]
            )

    return completed_challenges