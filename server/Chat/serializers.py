from rest_framework import serializers
from Chat.models import Chat
from Message.serializers import MessageSerializer
from User.models import User
from User.serializers import UserSerializer


class ChatSerializer(serializers.ModelSerializer):
    users = UserSerializer(many=True)
    messages = MessageSerializer(source="message_set", many=True)

    class Meta:
        model = Chat
        fields = '__all__'


class CreateChatSerializer(serializers.ModelSerializer):
    name = serializers.CharField(max_length=15)
    users = serializers.PrimaryKeyRelatedField(many=True, queryset=User.objects.all())

    class Meta:
        model = Chat
        fields = ('name', 'users')


class UpdateChatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Chat
        fields = ('name',)
