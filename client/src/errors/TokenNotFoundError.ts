import AppError from "./AppError";

class TokenNotFound extends AppError {
  constructor(message: string) {
    super(message, 401);
    this.name = "TokenNotFound";
  }
}

export default TokenNotFound;
