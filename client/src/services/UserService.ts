import type User from "../types/Entities/User";
import { getUsers } from "../api/backend/user";

export const getAllUsers = async (): Promise<Array<User>> => {
  try {
    const response = await getUsers();

    return response.data.users;
  } catch (error) {
    throw error;
  }
};
