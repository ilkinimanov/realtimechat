from rest_framework.decorators import api_view, permission_classes
from rest_framework_simplejwt.tokens import UntypedToken
from Auth.utils import get_tokens_for_user
from User.models import User
from User.serializers import UserSerializer
from realtimechat.responses import jsend_response
from rest_framework.status import HTTP_400_BAD_REQUEST, HTTP_201_CREATED, HTTP_200_OK, HTTP_401_UNAUTHORIZED
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView, TokenVerifyView
from rest_framework_simplejwt.serializers import TokenVerifySerializer
from rest_framework_simplejwt.authentication import JWTAuthentication
from Auth.serializers import MyTokenObtainPairSerializer
from django.db.utils import IntegrityError

@permission_classes([AllowAny])
@api_view(['POST'])
def SignUpView(request):
    try:
        email = request.data.get("email")
        first_name = request.data.get("firstName")
        last_name = request.data.get("lastName")
        password = request.data.get("password")

        user = User.objects.create_user(
            email=email, first_name=first_name, last_name=last_name, password=password)

        user.save()

        tokens = get_tokens_for_user(user)
        serializer = UserSerializer(user)

        return jsend_response(data={
            'accessToken': str(tokens['accessToken']),
            'refreshToken': str(tokens['refreshToken']),
            'user': serializer.data
        }, status="success", status_code=HTTP_201_CREATED)

    except ValueError as error:
        print(error)
        message = str(error)
        if isinstance(error, IntegrityError):
            message = "User with this email exists"
        print(error)
        return jsend_response(status="fail", status_code=HTTP_400_BAD_REQUEST, message=message)

    except Exception as error:
        print(error)
        return jsend_response(status="fail", status_code=HTTP_400_BAD_REQUEST, message=str(error))


class LoginView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)

        if serializer.is_valid():
            user = serializer.user
            tokens = get_tokens_for_user(user)
            user_serializer = UserSerializer(user)

            return jsend_response(
                status="success",
                message="Login successful",
                data={
                    'accessToken': str(tokens['accessToken']),
                    'refreshToken': str(tokens['refreshToken']),
                    'user': user_serializer.data
                },
                status_code=HTTP_200_OK
            )
        else:
            return jsend_response(
                status="fail",
                message=serializer.errors,
                status_code=HTTP_400_BAD_REQUEST
            )


class VerifyView(TokenVerifyView):
    permission_classes = [AllowAny]
    serializer_class = TokenVerifySerializer

    def post(self, request, *args, **kwargs):
        token = self.extract_token(request)

        if not token:
            return jsend_response(
                status="fail",
                message="No token provided",
                status_code=HTTP_400_BAD_REQUEST
            )

        serializer = self.get_serializer(data={'token': token})

        try:
            serializer.is_valid(raise_exception=True)
            validated_token = UntypedToken(token)

            user = UserSerializer(JWTAuthentication().get_user(validated_token)).data

            return jsend_response(
                status="success",
                message="Token is valid",
                data={
                    'user': user
                },
                status_code=HTTP_200_OK
            )
        except Exception as e:
            print(e)
            return jsend_response(
                status="fail",
                message="Invalid token",
                status_code=HTTP_401_UNAUTHORIZED
            )

    def extract_token(self, request):
        token = request.data.get('token')

        if not token:
            auth_header = request.headers.get('Authorization', '')
            if auth_header.startswith('Bearer '):
                token = auth_header.split(' ')[-1]

        return token
