import type Chat from "../../types/Entities/Chat";

interface ChatListItemProps {
  chat: Chat;
  isSelected: boolean;
  onClick: () => void;
}

export default function ChatListItem({ chat, isSelected, onClick }: ChatListItemProps) {
  return (
    <li
      onClick={onClick}
      className={`cursor-pointer px-4 py-3 rounded-lg transition text-white ${
        isSelected ? "bg-blue-600" : "hover:bg-gray-700"
      }`}
    >
      {chat.name}
    </li>
  );
}

