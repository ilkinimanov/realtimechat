from rest_framework import serializers
from Message.models import Message
from User.serializers import UserSerializer
from Chat.models import Chat


class MessageSerializer(serializers.ModelSerializer):
    sender = UserSerializer()

    class Meta:
        model = Message
        fields = '__all__'


class CreateMessageSerializer(serializers.ModelSerializer):
    chatId = serializers.PrimaryKeyRelatedField(queryset=Chat.objects.all())

    class Meta:
        model = Message
        fields = ('message', 'chatId')


class UpdateMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ('message')
