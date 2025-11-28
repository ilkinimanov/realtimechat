from Message.models import Message
from Message.exceptions import MessageNotFound
from Message.serializers import UpdateMessageSerializer
from User.models import User
from Chat.models import Chat
from django.db import DatabaseError


def get_all_messages():
    messages = Message.objects.all()

    return messages


def get_message_by_pk(pk: int) -> Message:
    try:
        message = Message.objects.get(pk=pk)

        return message
    except Message.DoesNotExist:
        raise MessageNotFound("Message not found with given pk")


def create_message(message: str, sender: User, chat: Chat) -> Message:
    try:
        message = Message.objects.create(
            message=message,
            sender=sender,
            chat=chat
        )

        return message

    except DatabaseError as e:
        raise Exception("Database error occurred")

    except Exception as e:
        raise Exception("Couldn't create chat")
    

def update_message_with_pk(pk: int, data):
    try:
        message = message.objects.get(pk=pk)

    except Message.DoesNotExist:
        raise MessageNotFound("Message not found with the given pk")



def delete_message_with_pk(pk):
    try:
        message = Message.objects.get(pk=pk)

        message.delete()

    except Message.DoesNotExist:
        raise MessageNotFound("Message not found with the given pk")
