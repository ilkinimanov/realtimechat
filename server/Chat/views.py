from django.forms import ValidationError
from rest_framework.views import APIView
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from Chat.exceptions import ChatNotFound, ChatPermissionDenied
from Chat.services import create_chat, delete_chat_with_pk, get_chat_with_pk, update_chat_with_pk
from User.exceptions import UserNotFound
from realtimechat.responses import jsend_response
from Chat.models import Chat
from Chat.serializers import ChatSerializer, CreateChatSerializer
from rest_framework.status import (
    HTTP_200_OK,
    HTTP_201_CREATED,
    HTTP_404_NOT_FOUND,
    HTTP_400_BAD_REQUEST,
    HTTP_401_UNAUTHORIZED,
    HTTP_403_FORBIDDEN,
    HTTP_500_INTERNAL_SERVER_ERROR
)

class ChatView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        try:
            pk = kwargs.get('pk')

            if pk is not None:
                chat = get_chat_with_pk(pk=pk, user=request.user)
                serialized = ChatSerializer(chat)
                data = {'chat': serialized.data}

            else:
                user = request.user
                chats = Chat.objects.filter(users=user)
                serialized = ChatSerializer(chats, many=True)
                data = {'chats': serialized.data}

            return jsend_response(data=data, status="success", status_code=HTTP_200_OK)

        except ChatNotFound:
            return jsend_response(status="fail", message="Chat doesn't exist", status_code=HTTP_404_NOT_FOUND)

        except ChatPermissionDenied:
            return jsend_response(status="fail", message="You don't have permission to perform the action", status_code=HTTP_401_UNAUTHORIZED)

        except Exception as e:
            return jsend_response(status="error", message="Internal server error", status_code=HTTP_500_INTERNAL_SERVER_ERROR)

    def post(self, request):
        try:
            chat_serializer = CreateChatSerializer(data=request.data)
            chat_serializer.is_valid(raise_exception=True)

            validated_data = chat_serializer.validated_data
            chat = create_chat(name=validated_data["name"], users=validated_data["users"], author=request.user)

            chat_serialized = ChatSerializer(chat)

            return jsend_response(
                data={'chat': chat_serialized.data},
                status="success",
                status_code=HTTP_201_CREATED
            )

        except UserNotFound:
            return jsend_response(status="fail", message="User doesn't exist", status_code=HTTP_404_NOT_FOUND)

        except ValidationError as error:
            return jsend_response(status="fail", message=str(error), status_code=HTTP_400_BAD_REQUEST)

        except Exception as e:
            return jsend_response(
                status="error",
                message="Internal server error",
                status_code=HTTP_500_INTERNAL_SERVER_ERROR
            )

    def patch(self, request, pk):
        try:
            chat = update_chat_with_pk(pk, request.user, request.data)
            chat_serializer = ChatSerializer(chat)

            return jsend_response(status="success", data={
                'chat': chat_serializer.data
            }, status_code=HTTP_200_OK)

        except ChatNotFound as error:
            return jsend_response(status="fail", status_code=HTTP_404_NOT_FOUND, message=str(error))

        except PermissionDenied as error:
            return jsend_response(status="fail", message=error, status_code=HTTP_403_FORBIDDEN)

        except Exception as e:
            return jsend_response(status="error", message="Internal server error occurred", status_code=HTTP_500_INTERNAL_SERVER_ERROR)


    def delete(self, request, pk):
        try:
            delete_chat_with_pk(pk=pk, user=request.user)

            return jsend_response(status="success", message="Chat deleted successfully", status_code=HTTP_200_OK)

        except Chat.DoesNotExist:
            return jsend_response(status="fail", message="You don't have permission to perform the action", status_code=HTTP_404_NOT_FOUND)

        except Exception as e:
            return jsend_response(status="error", status_code=HTTP_500_INTERNAL_SERVER_ERROR)
