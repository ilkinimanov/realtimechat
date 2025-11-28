import type Chat from "../../types/Entities/Chat";
import ChatListItem from "./ChatListItem";

interface ChatListProps {
  chats: Chat[];
  selectedChatId: number | null;
  onSelectChat: (chatId: number) => void;
}

export default function ChatList({
  chats,
  selectedChatId,
  onSelectChat,
}: ChatListProps) {
  if (chats.length === 0) {
    return (
      <ul className="space-y-2 overflow-y-auto max-h-[70vh]">
        <li className="px-4 py-3 text-gray-400 text-center">No chats yet</li>
      </ul>
    );
  }

  return (
    <ul className="space-y-2 overflow-y-auto max-h-[70vh]">
      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          chat={chat}
          isSelected={selectedChatId === chat.id}
          onClick={() => onSelectChat(chat.id)}
        />
      ))}
    </ul>
  );
}

