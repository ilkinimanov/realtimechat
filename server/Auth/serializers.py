from rest_framework_simplejwt.serializers import TokenObtainPairSerializer, TokenVerifySerializer
from User.models import User
from rest_framework import serializers

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user: User):
        token = super().get_token(user)
    
        token["id"] = user.id
        token["email"] = user.email
        token["firstName"] = user.first_name
        token["lastName"] = user.last_name

        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        data["user"] = {
            "id": self.user.id,
            "email": self.user.email,
            "firstName": self.user.first_name,
            "lastName": self.user.last_name,
        }

        return data
