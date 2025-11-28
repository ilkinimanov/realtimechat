import type User from "../../types/Entities/User";

interface UserCheckboxProps {
  user: User;
  isSelected: boolean;
  onToggle: () => void;
}

export default function UserCheckbox({ user, isSelected, onToggle }: UserCheckboxProps) {
  return (
    <label className="flex items-center gap-3 py-1 cursor-pointer hover:bg-gray-700 rounded px-2">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="cursor-pointer"
      />
      <span className="text-white">
        {user.firstName} {user.lastName}
      </span>
    </label>
  );
}

