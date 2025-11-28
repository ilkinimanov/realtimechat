import SidebarButton from "./SidebarButton";

interface SidebarHeaderProps {
  title: string;
  onCreateChat: () => void;
  onLogout: () => void;
}

export default function SidebarHeader({
  title,
  onCreateChat,
  onLogout,
}: SidebarHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="flex gap-2">
        <SidebarButton onClick={onCreateChat}>+ New</SidebarButton>
        <SidebarButton onClick={onLogout}>Logout</SidebarButton>
      </div>
    </div>
  );
}

