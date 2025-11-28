import type User from "../../types/Entities/User";
import UserCheckbox from "./UserCheckbox";

interface UserListProps {
  users: User[];
  currentUserId: number | null;
  selectedUserIds: number[];
  onToggleUser: (userId: number) => void;
}

export default function UserList({
  users,
  currentUserId,
  selectedUserIds,
  onToggleUser,
}: UserListProps) {
  const filteredUsers = users.filter((user) => user.id !== currentUserId);

  if (filteredUsers.length === 0) {
    return (
      <div className="max-h-64 overflow-y-auto border border-gray-700 rounded p-2">
        <p className="text-gray-400 text-center py-4">No users available</p>
      </div>
    );
  }

  return (
    <div className="max-h-64 overflow-y-auto border border-gray-700 rounded p-2">
      {filteredUsers.map((user) => (
        <UserCheckbox
          key={user.id}
          user={user}
          isSelected={selectedUserIds.includes(user.id)}
          onToggle={() => onToggleUser(user.id)}
        />
      ))}
    </div>
  );
}

