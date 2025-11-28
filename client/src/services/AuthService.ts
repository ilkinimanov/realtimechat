import api from "../api/backend/api";
import { getVerifyToken } from "../api/backend/auth";
import type { LoginDto, SignUpDto } from "../dto/auth.dto";
import AppError from "../errors/AppError";
import AuthError from "../errors/AuthError";
import TokenNotFound from "../errors/TokenNotFoundError";
import type User from "../types/Entities/User";
import type { BaseResponse } from "../types/Response/BaseResponse";
import type { LoginResponse } from "../types/Response/LoginResponse";
import type { SignUpResponse } from "../types/Response/SignUpResponse";
import type VerifyTokenResponse from "../types/Response/VerifyTokenResponse";

export const login = async (
  loginDto: LoginDto
): Promise<BaseResponse<LoginResponse>> => {
  try {
    const { email, password } = loginDto;
    const res = await api.post("/auth/login", { email, password });

    return res.data;
  } catch (error: any) {
    const status = error?.response?.status;

    if (status === 401) {
      throw new AuthError("Wrong email or password.", 401);
    }

    throw new AppError(
      error?.response?.data?.message || "Something went wrong",
      status
    );
  }
};

export const signUp = async (
  signUpDto: SignUpDto
): Promise<BaseResponse<SignUpResponse>> => {
  try {
    const { email, firstName, lastName, password } = signUpDto;

    const res = await api.post("/auth/signup", {
      email,
      firstName,
      lastName,
      password,
    });

    return res.data;
  } catch (error: any) {
    const status = error?.response?.status;

    if (status === 409) {
      throw new AuthError("Email already exists.", 409);
    }

    throw new AppError(
      error?.response?.data?.message || "Something went wrong",
      status
    );
  }
};

export const verifyToken = async (): Promise<
  BaseResponse<VerifyTokenResponse>
> => {
  try {
    const token = localStorage.getItem("access");

    if (!token) throw new TokenNotFound("Access token not found");

    const response = await api.post("/auth/verify", {
      token: token,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const accessToken = localStorage.getItem("access");

    if (!accessToken) {
      return null;
    }

    const response = await getVerifyToken(accessToken);

    return response.data.user;
  } catch (error) {
    throw error;
  }
};
