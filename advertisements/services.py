from django.db import transaction
from django.utils import timezone

from .models import AdReward
from wallet.services import credit_coins


@transaction.atomic
def grant_ad_reward(ad_reward):

    ad_reward = AdReward.objects.select_for_update().get(
        pk=ad_reward.pk
    )

    # Prevent duplicate reward granting
    if ad_reward.status == 'GRANTED':
        return False

    # Only verified advertisements can receive rewards
    if ad_reward.status != 'VERIFIED':
        return False

    if ad_reward.reward_type == 'COINS':

        credit_coins(
            user=ad_reward.user,
            amount=ad_reward.reward_amount,
            source='REWARDED_AD',
            description='Coins earned from rewarded advertisement'
        )

    ad_reward.status = 'GRANTED'
    ad_reward.granted_at = timezone.now()

    ad_reward.save(
        update_fields=['status', 'granted_at']
    )

    return True