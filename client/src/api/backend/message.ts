import type { AxiosResponse } from "axios";
import type { PostMessageDto } from "../../dto/message.dto";
import type Message from "../../types/Entities/Message";
import type { BaseResponse } from "../../types/Response/BaseResponse";
import api from "./api";
import type CreateMessageResponse from "../../types/Response/CreateMessageResponse";

export const postMessage = async (
  postMessageDto: PostMessageDto,
  token: string
): Promise<Message> => {
  try {
    const { message, chatId } = postMessageDto;

    const response: AxiosResponse<BaseResponse<CreateMessageResponse>> =
      await api.post(
        "/message/",
        {
          message,
          chatId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

    const newMessage = response.data.data.message;

    return newMessage;
  } catch (error) {
    throw error;
  }
};
