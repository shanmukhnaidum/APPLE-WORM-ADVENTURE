from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import WalletTransaction
from .serializers import WalletTransactionSerializer
from django.db.models import Sum
from django.db.models.functions import Coalesce
from django.db.models import Value
from django.db import models
from rest_framework.response import Response


class WalletTransactionListView(generics.ListAPIView):

    serializer_class = WalletTransactionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return WalletTransaction.objects.filter(
            user=self.request.user
        ).order_by('-created_at')   
class WalletBalanceView(generics.GenericAPIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        transactions = WalletTransaction.objects.filter(user=user)

        totals = transactions.aggregate(
            total_earned=Coalesce(
                Sum('amount', filter=models.Q(transaction_type='CREDIT')),
                Value(0)
            ),
            total_spent=Coalesce(
                Sum('amount', filter=models.Q(transaction_type='DEBIT')),
                Value(0)
            )
        )

        return Response({
            'current_balance': user.total_coins,
            'total_earned': totals['total_earned'],
            'total_spent': totals['total_spent'],
            'total_transactions': transactions.count()
        })