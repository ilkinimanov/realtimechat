import type User from "./User";

export default interface Message {
  id: number;
  message: string;
  chatId: number;
  sender: User;
  sent_at: string;
}
