import type { AxiosResponse } from "axios";
import type { PostChatDto } from "../../dto/chat.dto";
import type { BaseResponse } from "../../types/Response/BaseResponse";
import type ChatResponse from "../../types/Response/ChatResponse";
import type Chat from "../../types/Entities/Chat";
import api from "./api";

export const postChat = async (
  postChatDto: PostChatDto,
  token: string
): Promise<Chat> => {
  try {
    const { name, users } = postChatDto;

    console.log("postChat API call:", { name, users, token: token ? "present" : "missing" });

    const response: AxiosResponse<BaseResponse<ChatResponse>> = await api.post(
      "/chat/",
      {
        name,
        users,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("postChat response:", response.data);

    const newChat = response.data.data.chat;

    return newChat;
  } catch (error: any) {
    console.error("postChat error:", error);
    console.error("Error details:", error.response?.data || error.message);
    throw error;
  }
};
