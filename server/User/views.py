from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.status import (HTTP_200_OK, HTTP_400_BAD_REQUEST)
from User.serializers import UserSerializer
from User.models import User
from realtimechat.responses import jsend_response


class UserView(APIView):
    def get(self, request):
        try:
            users = User.objects.all()
            serializer = UserSerializer(users, many=True)

            return jsend_response(data={
                'users': serializer.data
            }, status="success", status_code=HTTP_200_OK)

        except Exception:
            return jsend_response(status="fail", message="Unexpected error occurred")
