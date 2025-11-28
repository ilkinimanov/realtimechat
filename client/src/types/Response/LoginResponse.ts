import type User from "../Entities/User";

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}
