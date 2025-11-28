class ChatNotFound(Exception):
    def __init__(self, message):
        self.message = message

class ChatPermissionDenied(Exception):
    def __init__(self, message):
        super().__init__(message)
