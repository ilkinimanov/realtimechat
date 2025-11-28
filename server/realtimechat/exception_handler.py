from rest_framework.exceptions import NotAuthenticated, PermissionDenied
from rest_framework.views import exception_handler
from rest_framework.status import HTTP_401_UNAUTHORIZED
from realtimechat.responses import jsend_response


def custom_exception_handler(exc, context):
    if (isinstance(exc, NotAuthenticated)):
        return jsend_response(status="fail", message="Authentication credentials not provided", status_code=HTTP_401_UNAUTHORIZED)
    elif (isinstance(exc, PermissionDenied)):
        return jsend_response(status="fail", message="You don't have permission to perform this action")
    
    return exception_handler(exc, context)
