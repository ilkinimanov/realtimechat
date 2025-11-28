import type { LoginDto, SignUpDto } from "../../dto/auth.dto";
import type { BaseResponse } from "../../types/Response/BaseResponse";
import type { LoginResponse } from "../../types/Response/LoginResponse";
import type { SignUpResponse } from "../../types/Response/SignUpResponse";
import type VerifyTokenResponse from "../../types/Response/VerifyTokenResponse";
import api from "./api";

export const getVerifyToken = async (
  token: string
): Promise<BaseResponse<VerifyTokenResponse>> => {
  try {
    const respone = await api.post("/auth/verify", {
      token: token,
    });

    return respone.data;
  } catch (error) {
    throw error;
  }
};

export const postLogin = async (
  loginDto: LoginDto
): Promise<BaseResponse<LoginResponse>> => {
  try {
    const { email, password } = loginDto;
    const response = await api.post("/auth/login", { email, password });

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const postSignUp = async (
  signUpDto: SignUpDto
): Promise<BaseResponse<SignUpResponse>> => {
  try {
    const { email, firstName, lastName, password } = signUpDto;
    const response = await api.post("/auth/signup", {
      email,
      firstName,
      lastName,
      password,
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};
