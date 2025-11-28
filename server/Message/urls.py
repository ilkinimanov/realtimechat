from rest_framework.urls import path
from Message.views import MessageView

urlpatterns = [
    path('', MessageView.as_view()),
    path('<int:pk>', MessageView.as_view()),
]
