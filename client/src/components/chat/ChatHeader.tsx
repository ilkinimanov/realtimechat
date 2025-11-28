interface ChatHeaderProps {
  chatName: string | null;
}

export default function ChatHeader({ chatName }: ChatHeaderProps) {
  return (
    <div className="px-6 py-4 border-b border-gray-700 bg-gray-800">
      <h2 className="text-lg font-medium">
        {chatName || "No Chat Selected"}
      </h2>
    </div>
  );
}

