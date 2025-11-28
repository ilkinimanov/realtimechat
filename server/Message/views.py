from rest_framework.views import APIView
from Message.permission import IsMessageSender
from Message.models import Message
from Message.serializers import MessageSerializer, CreateMessageSerializer, UpdateMessageSerializer
from Message.services import create_message
from Chat.models import Chat
from Chat.exceptions import ChatNotFound
from realtimechat.responses import jsend_response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from rest_framework.status import (
    HTTP_200_OK,
    HTTP_201_CREATED,
    HTTP_404_NOT_FOUND,
    HTTP_400_BAD_REQUEST,
    HTTP_401_UNAUTHORIZED,
    HTTP_403_FORBIDDEN,
    HTTP_500_INTERNAL_SERVER_ERROR,
    HTTP_204_NO_CONTENT
)
from rest_framework.serializers import ValidationError
from Message.exceptions import MessageNotFound


class MessageView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        try:
            if (kwargs.get('pk') is not None):
                pk = kwargs.get('pk')
                message = Message.objects.get(pk=pk)
                message_serializer = MessageSerializer(message)

                data = {
                    'message': message_serializer.data
                }

            else:
                messages = Message.objects.all()
                messages_serializer = MessageSerializer(messages, many=True)

                data = {
                    'messages': messages_serializer.data
                }

            return jsend_response(status="success", data=data)

        except MessageNotFound as exception:
            return jsend_response(
                status="fail",
                message=str(exception),
                status_code=HTTP_404_NOT_FOUND
            )

        except PermissionDenied:
            return jsend_response(
                status="fail",
                message="You don't have permission to perform the action",
                status_code=HTTP_403_FORBIDDEN
            )

        except Exception as e:
            return jsend_response(status="error", message="Internal server error occurred",
                                  status_code=HTTP_500_INTERNAL_SERVER_ERROR)

    def post(self, request):
        try:
            payload = CreateMessageSerializer(data=request.data)
            if not payload.is_valid():
                raise ValidationError("Invalid message details")


            message_content = payload.validated_data["message"]
            chat = payload.validated_data["chatId"]

            message = create_message(message_content, request.user, chat)

            message_serializer = MessageSerializer(message)

            return jsend_response(
                status="success",
                data={"message": message_serializer.data},
                message="Message created successfully",
                status_code=HTTP_201_CREATED
            )

        except ChatNotFound:
            return jsend_response(
                status="fail",
                message="Chat doesn't exist",
                status_code=HTTP_404_NOT_FOUND
            )

        except ValidationError as e:
            return jsend_response(
                status="fail",
                message="Payload isn't valid",
                status_code=HTTP_400_BAD_REQUEST
            )

        except ValueError as e:
            return jsend_response(
                status="fail",
                message=str(e) if str(e) else "Invalid value provided",
                status_code=HTTP_400_BAD_REQUEST
            )

        except Exception as e:
            return jsend_response(status="error", message="Internal server error occurred",
                                status_code=HTTP_500_INTERNAL_SERVER_ERROR)


    def patch(self, request, pk):
        try:
            message = Message.objects.get(pk=pk)

            message_serializer = UpdateMessageSerializer(
                message, data=request.data, partial=True
            )
            if not message_serializer.is_valid():
                raise ValidationError(message_serializer.errors)

            message_serializer.save()

            return jsend_response(
                status="success",
                data={"message": message_serializer.data},
                status_code=HTTP_200_OK
            )

        except PermissionDenied:
            return jsend_response(
                status="fail",
                message="You don't have permission to perform the action",
                status_code=HTTP_403_FORBIDDEN
            )

        except Message.DoesNotExist:
            return jsend_response(
                status="fail",
                message="Message doesn't exist",
                status_code=HTTP_404_NOT_FOUND
            )

        except ValidationError as e:
            return jsend_response(
                status="fail",
                message=str(e) if str(e) else "Invalid data provided",
                status_code=HTTP_400_BAD_REQUEST
            )

        except Exception as e:
            return jsend_response(
                status="error",
                message="Internal server error occurred",
                status_code=HTTP_500_INTERNAL_SERVER_ERROR
            )

    def delete(self, request, pk):
        try:
            message = Message.objects.get(pk=pk)
            message.delete()

            return jsend_response(
                status="success",
                message="Message deleted successfully",
                status_code=HTTP_204_NO_CONTENT
            )

        except Message.DoesNotExist:
            return jsend_response(
                status="fail",
                message="Message doesn't exist",
                status_code=HTTP_404_NOT_FOUND
            )

        except PermissionDenied:
            return jsend_response(
                status="fail",
                message="You don't have permission to perform this action",
                status_code=HTTP_403_FORBIDDEN
            )

        except Exception as e:
            return jsend_response(
                status="error",
                message="Internal server error occurred",
                status_code=HTTP_500_INTERNAL_SERVER_ERROR
            )
