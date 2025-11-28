from django.db import models
from User.models import User
from Chat.models import Chat

class Message (models.Model):
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField(verbose_name="message")
    chat = models.ForeignKey(Chat, on_delete=models.CASCADE)
    sent_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.message[:10]
