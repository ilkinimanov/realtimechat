import type { BaseResponse } from "../../types/Response/BaseResponse";
import type UsersResponse from "../../types/Response/UsersResponse";
import api from "./api";

export const getUsers = async (): Promise<BaseResponse<UsersResponse>> => {
  try {
    const response = await api.get("/user/");

    return response.data;
  } catch (error) {
    throw error;
  }
};
