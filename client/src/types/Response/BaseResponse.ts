export interface BaseResponse<T> {
  status: "success" | "fail" | "error";
  message: "string" | undefined;
  data: T;
}
