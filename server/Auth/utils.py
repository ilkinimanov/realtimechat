from rest_framework_simplejwt.tokens import AccessToken, RefreshToken
from User.models import User


def get_tokens_for_user(user: User):
    refreshToken    = RefreshToken.for_user(user)
    accessToken     = AccessToken.for_user(user)

    return {
        'accessToken': accessToken,
        'refreshToken': refreshToken
    }
