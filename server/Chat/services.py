from django.db import DatabaseError
from django.db.models import QuerySet
from Chat.exceptions import ChatNotFound, ChatPermissionDenied
from Chat.models import Chat
from Chat.serializers import UpdateChatSerializer
from User.models import User
from typing import List

def get_all_chats():
    try:
        chats = Chat.objects.all()
    except DatabaseError:
        raise DatabaseError("Database error occurred")


def get_chat_with_pk(pk: int, user: User) -> Chat:
    try:
        chat = Chat.objects.get(pk=pk)

        if not user in chat.users.all():
            raise ChatPermissionDenied("You don't have permission to perform the action")

        return chat

    except Chat.DoesNotExist:
        raise ChatNotFound("Chat was not found with given pk")
    
    except ChatPermissionDenied as error:
        raise error


def create_chat(name: str, users: List[QuerySet[User]], author: User):
    try:
        chat = Chat.objects.create(name=name)

        if users:
            for user in users:
                chat.users.add(user)

        chat.users.add(author)

        return chat

    except DatabaseError:
        raise DatabaseError("Database error occurred")


def update_chat_with_pk(pk: int, user: User, data):
    try:
        chat = Chat.objects.get(pk=pk)

        if not user in chat.users.all():
            raise ChatPermissionDenied("You don't have permission to update the chat")

        chat_serializer = UpdateChatSerializer(chat, data=data, partial=True)

        if chat_serializer.is_valid():
            chat = chat_serializer.save()

            return chat

    except Chat.DoesNotExist:
        raise ChatNotFound("Chat was not found with the given pk")
    
    except Exception as error:
        raise error


def delete_chat_with_pk(pk: int, user: User):
    try:
        chat = Chat.objects.get(pk=pk)

        if not user in chat.users.all():
            raise ChatPermissionDenied("You don't have permission to perform the action")

        chat.delete()

        return

    except Chat.DoesNotExist:
        raise ChatNotFound("Chat was not found with given pk")
    except Exception as error:
        raise error
