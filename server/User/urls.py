from rest_framework.urls import path
from User.views import UserView

urlpatterns = [
    path('', UserView.as_view())
]
