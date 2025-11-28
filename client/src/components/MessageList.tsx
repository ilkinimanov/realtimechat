import { useEffect, useRef } from "react";
import type Message from "../types/Entities/Message";
import type User from "../types/Entities/User";
import ChatMessage from "./chat/ChatMessage";
import EmptyMessageList from "./chat/EmptyMessageList";

interface MessageListProps {
  messages: Message[];
  currentUser: User | null;
}

export default function MessageList({ messages, currentUser }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!messages.length) {
    return <EmptyMessageList ref={messagesEndRef} />;
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 bg-gray-900">
      {messages.map((msg) => (
        <ChatMessage
          key={msg.id}
          message={msg}
          isOwnMessage={msg.sender.id === currentUser?.id}
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

