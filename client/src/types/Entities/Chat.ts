import type Message from "./Message";
import type User from "./User";

export default interface Chat {
  id: number;
  name: string;
  messages: Array<Message>;
  users: Array<User>;
}
