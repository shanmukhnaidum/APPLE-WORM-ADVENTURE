from django.urls import path
from .views import GameHistoryListView

urlpatterns = [
    path('', GameHistoryListView.as_view(), name='game-history'),
]