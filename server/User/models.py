from django.db import models
from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager


class UserManager(BaseUserManager):
    @classmethod
    def normalize_name(cls, name: str):
        return name[0].upper() + name[1:]

    def create_user(self, email, password, first_name, last_name):

        if not email:
            raise ValueError("Email field is required")

        if not first_name:
            raise ValueError("First Name field is required")

        if not last_name:
            raise ValueError("Last name field is required")

        email = self.normalize_email(email)
        first_name = self.normalize_name(first_name)
        last_name = self.normalize_name(last_name)

        user = self.model(email=email, first_name=first_name,
                          last_name=last_name)
        
        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, first_name, last_name, password):
        user = self.create_user(email, password, first_name, last_name)
        user.is_superuser = True

        user.save(using=self._db)

        return user


class User(AbstractBaseUser):
    email = models.EmailField(unique=True, verbose_name="email")
    first_name = models.CharField(max_length=20)
    last_name = models.CharField(max_length=20)

    is_superuser = models.BooleanField(default=False)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']
    objects = UserManager()

    def __str__(self):
        return f"{self.first_name} {self.last_name} {self.email}"
