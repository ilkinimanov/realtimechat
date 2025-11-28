from rest_framework.urls import path
from django.urls import include

urlpatterns = [
    path('auth/', include("Auth.urls")),
    path('user/', include("User.urls")),
    path('chat/', include("Chat.urls")),
    path('message/', include("Message.urls")),
]
