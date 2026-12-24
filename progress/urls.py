from django.urls import path
from .views import PlayerProgressListView, CompleteLevelView

urlpatterns = [

    path(
        '',
        PlayerProgressListView.as_view(),
        name='player-progress'
    ),

    path(
        'complete/',
        CompleteLevelView.as_view(),
        name='complete-level'
    ),

]