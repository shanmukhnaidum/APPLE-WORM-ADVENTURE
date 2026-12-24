from rest_framework import serializers
from .models import WalletTransaction


class WalletTransactionSerializer(serializers.ModelSerializer):

    class Meta:
        model = WalletTransaction
        fields = [
            'id',
            'transaction_type',
            'source',
            'amount',
            'description',
            'balance_after',
            'created_at'
        ]
        read_only_fields = fields