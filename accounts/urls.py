from django.urls import path
from .views import RegisterView, UserListView, UserProfileView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView


urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('users/', UserListView.as_view(), name='user-list'),
    path('login/',TokenObtainPairView.as_view(),name='token_obtain_pair'),
    path('profile/', UserProfileView.as_view(), name='profile'),
     path('login/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

