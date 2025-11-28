import type Message from "../../types/Entities/Message";

interface ChatMessageProps {
  message: Message;
  isOwnMessage: boolean;
}

export default function ChatMessage({ message, isOwnMessage }: ChatMessageProps) {
  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs px-4 py-3 rounded-lg shadow ${
          isOwnMessage
            ? "bg-blue-600 text-white rounded-br-none ml-8"
            : "bg-gray-700 text-gray-200 rounded-bl-none mr-8"
        }`}
      >
        <p className="break-words">{message.message}</p>
        <div className={`text-xs mt-1 ${isOwnMessage ? "text-blue-100" : "text-gray-300"}`}>
          {message.sender.firstName} {message.sender.lastName}
        </div>
      </div>
    </div>
  );
}

