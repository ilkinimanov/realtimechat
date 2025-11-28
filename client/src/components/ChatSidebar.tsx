import type Chat from "../types/Entities/Chat";
import SidebarHeader from "./chat/SidebarHeader";
import ChatList from "./chat/ChatList";

interface ChatSidebarProps {
  chats: Chat[];
  selectedChatId: number | null;
  onSelectChat: (chatId: number) => void;
  onCreateChat: () => void;
  onLogout: () => void;
}

export default function ChatSidebar({
  chats,
  selectedChatId,
  onSelectChat,
  onCreateChat,
  onLogout,
}: ChatSidebarProps) {
  return (
    <aside className="w-72 bg-gray-800 border-r border-gray-700 p-4 space-y-6">
      <SidebarHeader
        title="Chats"
        onCreateChat={onCreateChat}
        onLogout={onLogout}
      />
      <ChatList
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={onSelectChat}
      />
    </aside>
  );
}

