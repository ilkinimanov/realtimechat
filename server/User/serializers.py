from rest_framework import serializers
from User.models import User

class UserSerializer(serializers.ModelSerializer):
    firstName = serializers.CharField(source='first_name')
    lastName = serializers.CharField(source='last_name')

    class Meta:
        model = User
        fields = ['id', 'email', 'firstName', 'lastName']


class CreateUserSerializer(serializers.ModelSerializer):
    raw_password = serializers.CharField(write_only=True, min_length=8, max_length=20)

    class Meta:
        model = User
        fields = ['email', 'first_name', 'last_name', 'raw_password']
