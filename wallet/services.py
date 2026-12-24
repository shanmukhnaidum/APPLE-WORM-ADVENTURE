from django.db import transaction
from django.db.models import F

from .models import WalletTransaction



@transaction.atomic
def credit_coins(user, amount, source, description):

    if amount <= 0:
        raise ValueError("Credit amount must be greater than zero.")

    user = type(user).objects.select_for_update().get(pk=user.pk)

    new_balance = user.total_coins + amount

    type(user).objects.filter(pk=user.pk).update(
        total_coins=F('total_coins') + amount
    )

    WalletTransaction.objects.create(
        user=user,
        transaction_type='CREDIT',
        source=source,
        amount=amount,
        description=description,
        balance_after=new_balance
    )

    return new_balance


@transaction.atomic
def debit_coins(user, amount, source, description):

    if amount <= 0:
        raise ValueError("Debit amount must be greater than zero.")

    user = type(user).objects.select_for_update().get(pk=user.pk)

    if user.total_coins < amount:
        raise ValueError("Insufficient wallet balance.")

    new_balance = user.total_coins - amount

    type(user).objects.filter(pk=user.pk).update(
        total_coins=F('total_coins') - amount
    )

    WalletTransaction.objects.create(
        user=user,
        transaction_type='DEBIT',
        source=source,
        amount=amount,
        description=description,
        balance_after=new_balance
    )

    return new_balance