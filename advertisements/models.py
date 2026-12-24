from django.db import models
from django.conf import settings


class AdReward(models.Model):

    REWARD_TYPES = [
        ('COINS', 'Coins'),
        ('DOUBLE_SCORE', 'Double Score'),
        ('EXTRA_LIFE', 'Extra Life'),
        ('EXTRA_MOVES', 'Extra Moves'),
    ]

    STATUS_CHOICES = [
        ('REQUESTED', 'Requested'),
        ('AD_STARTED', 'Ad Started'),
        ('AD_COMPLETED', 'Ad Completed'),
        ('VERIFYING', 'Verifying'),
        ('VERIFIED', 'Verified'),
        ('GRANTED', 'Granted'),
        ('REJECTED', 'Rejected'),
        ('EXPIRED', 'Expired'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='ad_rewards'
    )

    reward_type = models.CharField(
        max_length=30,
        choices=REWARD_TYPES
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='REQUESTED'
    )

    reward_amount = models.PositiveIntegerField(default=0)

    ad_event_id = models.CharField(
        max_length=255,
        unique=True
    )
    provider = models.CharField(
        max_length=30,
        default='ADMOB'
    )

    provider_transaction_id = models.CharField(
        max_length=255,
        unique=True,
        null=True,
        blank=True
    )

    provider_reward_amount = models.PositiveIntegerField(
        null=True,
        blank=True
    )

    provider_reward_item = models.CharField(
        max_length=100,
        blank=True
    )

    game_session_id = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    verified_at = models.DateTimeField(null=True, blank=True)

    granted_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.username} - {self.reward_type} - {self.status}"

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Advertisement Reward'
        verbose_name_plural = 'Advertisement Rewards'