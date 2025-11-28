import type { AxiosResponse } from "axios";
import api from "../api/backend/api";
import type Chat from "../types/Entities/Chat";
import type { BaseResponse } from "../types/Response/BaseResponse";
import type { ChatsResponse } from "../types/Response/ChatsResponse";
import type { CreateChatDto } from "../dto/chat.dto";

export const getChats = async (): Promise<Array<Chat>> => {
  try {
    const response: AxiosResponse<BaseResponse<ChatsResponse>> = await api.get(
      "/chat/",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
      }
    );

    const chats = response.data.data.chats;

    return chats;
  } catch (error) {
    throw error;
  }
};

export const createChat = async (chat: CreateChatDto): Promise<Chat> => {
  try {
    const newChat: Chat = await api.post("/chat", { ...chat });

    return newChat;
  } catch (error) {
    throw error;
  }
};
