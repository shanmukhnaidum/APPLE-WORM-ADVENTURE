from django.urls import path
from .views import DailyChallengeListView

urlpatterns = [
    path('', DailyChallengeListView.as_view(), name='daily-challenge-list'),
]