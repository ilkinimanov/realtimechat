from rest_framework.response import Response

def jsend_response(status: "str", status_code, data=None, message=None):
    response = {
        'status': status,
    }

    if data:
        response['data'] = data
    if message:
        response['message'] = message

    return Response(response, status=status_code)
