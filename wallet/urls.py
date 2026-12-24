from django.urls import path
from .views import WalletTransactionListView
from .views import WalletTransactionListView, WalletBalanceView

urlpatterns = [
    path('transactions/', WalletTransactionListView.as_view(), name='wallet-transactions'),
    path('balance/', WalletBalanceView.as_view(), name='wallet-balance'),
]