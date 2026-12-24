from django.db import models
from django.conf import settings


class WalletTransaction(models.Model):

    TRANSACTION_TYPES = [
        ('CREDIT', 'Credit'),
        ('DEBIT', 'Debit'),
    ]

    SOURCE_CHOICES = [
        ('ACHIEVEMENT', 'Achievement'),
        ('DAILY_CHALLENGE', 'Daily Challenge'),
        ('REWARDED_AD', 'Rewarded Advertisement'),
        ('GAME_BOOSTER', 'Game Booster'),
        ('ADMIN', 'Admin Adjustment'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='wallet_transactions'
    )

    transaction_type = models.CharField(
        max_length=10,
        choices=TRANSACTION_TYPES
    )

    source = models.CharField(
        max_length=30,
        choices=SOURCE_CHOICES
    )

    amount = models.PositiveIntegerField()

    description = models.CharField(max_length=255)

    balance_after = models.PositiveIntegerField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.transaction_type} - {self.amount} coins"

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Wallet Transaction'
        verbose_name_plural = 'Wallet Transactions'