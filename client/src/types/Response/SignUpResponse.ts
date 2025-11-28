import type User from "../Entities/User";

export interface SignUpResponse {
  access: string;
  refresh: string;
  user: User;
}
