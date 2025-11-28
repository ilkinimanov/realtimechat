import { useEffect, useState } from "react";
import type Chat from "../types/Entities/Chat";
import type Message from "../types/Entities/Message";
import type User from "../types/Entities/User";
import { getChats } from "../services/ChatService";
import { getAllUsers } from "../services/UserService";
import { useNavigate } from "react-router";
import type { CreateChatDto } from "../dto/chat.dto";
import { postChat } from "../api/backend/chat";
import { postMessage } from "../api/backend/message";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";
import ChatSidebar from "../components/ChatSidebar";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import CreateChatModal from "../components/CreateChatModal";
import ChatHeader from "../components/chat/ChatHeader";

function ChatPage() {
  const navigate = useNavigate();
  const { socket } = useSocket();
  const auth = useAuth();
  const currentUser = auth?.currentUser || null;
  const [chats, setChats] = useState<Chat[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [newChatName, setNewChatName] = useState("");

  const selectedChat = chats.find((chat) => chat.id === selectedChatId);

  useEffect(() => {
    async function fetchData() {
      if (!currentUser) {
        setChats([]);
        setUsers([]);
        return;
      }

      try {
        const [chatsData, usersData] = await Promise.all([
          getChats(),
          getAllUsers(),
        ]);
        setChats(chatsData);
        setUsers(usersData);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    }

    fetchData();
  }, [currentUser]);

  useEffect(() => {
    if (!socket || !currentUser) return;

    const handleReceiveMessage = (message: Message) => {
      if (message.sender.id !== currentUser.id) {
        setChats((prev) =>
          prev.map((chat) =>
            chat.id === message.chatId
              ? { ...chat, messages: [...chat.messages, message] }
              : chat
          )
        );
      }
    };

    socket.on("receive_message", handleReceiveMessage);

    return () => {
      socket.off("receive_message", handleReceiveMessage);
    };
  }, [socket, currentUser]);

  useEffect(() => {
    if (socket && selectedChatId) {
      socket.emit("join_chat", selectedChatId);
      return () => {
        socket.emit("leave_chat", selectedChatId);
      };
    }
  }, [socket, selectedChatId]);

  const sendMessage = async () => {
    if (!input.trim() || !selectedChat || !currentUser || !socket) return;

    const messageContent = input.trim();
    setInput("");

    const newMessage: Message = {
      id: Date.now(),
      message: messageContent,
      chatId: selectedChat.id,
      sender: currentUser,
      sent_at: Date.now().toString(),
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat.id
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );

    socket.emit("send_message", {
      message: newMessage,
    });

    try {
      await postMessage(
        { message: messageContent, chatId: selectedChat.id },
        localStorage.getItem("access") || ""
      );
    } catch (error) {
      console.error("Failed to save message:", error);
    }
  };

  const toggleUser = (userId: number) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };
  
  const createChat = async () => {
    
    if (!currentUser || selectedUsers.length === 0) {
      return;
    }

    try {
      const name =
        newChatName.trim() ||
        users
          .filter((user) => selectedUsers.includes(user.id))
          .map((u) => `${u.firstName} ${u.lastName}`)
          .join(", ");

      const newChatDto: CreateChatDto = {
        name,
        users: [currentUser.id, ...selectedUsers],
      };


      const newChat = await postChat(
        newChatDto,
        localStorage.getItem("access") || ""
      );

      setChats((prev) => [...prev, newChat]);
      setSelectedChatId(newChat.id);
      setSelectedUsers([]);
      setNewChatName("");
      setShowUserModal(false);
    } catch (error) {
      console.error("Failed to create chat:", error);
    }
  };

  const handleLogout = () => {
    auth?.clearUser?.();
    
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    
    window.dispatchEvent(new Event("auth-change"));
    
    setChats([]);
    setUsers([]);
    setSelectedChatId(null);
    setInput("");
    setSelectedUsers([]);
    setNewChatName("");
    
    navigate("/auth/login");
  };

  return (
    <div className="h-screen flex bg-gray-900 text-gray-100 font-sans relative">
      <ChatSidebar
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        onCreateChat={() => setShowUserModal(true)}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col">
        <ChatHeader chatName={selectedChat?.name || null} />

        <MessageList
          messages={selectedChat?.messages || []}
          currentUser={currentUser}
        />

        <MessageInput
          value={input}
          onChange={setInput}
          onSend={sendMessage}
          disabled={!selectedChat || !socket}
        />
      </div>

      <CreateChatModal
        isOpen={showUserModal}
        users={users.filter((user) => user.id !== currentUser?.id )}
        currentUser={currentUser}
        selectedUsers={selectedUsers}
        newChatName={newChatName}
        onClose={() => setShowUserModal(false)}
        onToggleUser={toggleUser}
        onChatNameChange={setNewChatName}
        onCreate={createChat}
      />
    </div>
  );
}

export default ChatPage;
