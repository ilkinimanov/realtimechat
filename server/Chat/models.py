from django.db import models
from User.models import User

class Chat (models.Model):
    name = models.CharField(verbose_name="name")
    users = models.ManyToManyField(User)

    def __str__(self):
        return self.name
