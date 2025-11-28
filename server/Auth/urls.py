from rest_framework.urls import path
from rest_framework_simplejwt.views import (
    TokenRefreshView)
from Auth.views import SignUpView, LoginView, VerifyView


urlpatterns = [
    path('login', LoginView.as_view()),
    path('signup', SignUpView),
    path('refresh', TokenRefreshView.as_view()),
    path('verify', VerifyView.as_view())
]
