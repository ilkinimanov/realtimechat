import AppError from "./AppError";

class AuthError extends AppError {
  constructor(message: string, statusCode: number) {
    super(message, statusCode);
    this.name = "AuthError";
  }
}

export default AuthError;
