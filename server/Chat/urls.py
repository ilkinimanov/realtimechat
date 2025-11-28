from rest_framework.urls import path
from Chat.views import ChatView

urlpatterns = [
    path('', ChatView.as_view()),
    path('<int:pk>', ChatView.as_view()),
]
