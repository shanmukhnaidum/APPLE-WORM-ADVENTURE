from django.urls import path

from .views import (
    AdRewardRequestView,
    AdRewardHistoryView,
    AdRewardVerificationView,
    AdMobSSVCallbackView,
)

urlpatterns = [
    path(
        'request/',
        AdRewardRequestView.as_view(),
        name='ad-reward-request'
    ),

    path(
        'history/',
        AdRewardHistoryView.as_view(),
        name='ad-reward-history'
    ),
    path(
    'verify/',
    AdRewardVerificationView.as_view(),
    name='ad-reward-verify'
    ),
    path(
    'admob/ssv/',
    AdMobSSVCallbackView.as_view(),
    name='admob-ssv-callback'
   ),
]