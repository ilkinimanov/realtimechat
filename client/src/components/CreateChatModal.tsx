import type User from "../types/Entities/User";
import Modal from "./common/Modal";
import ModalActions from "./common/ModalActions";
import ChatNameField from "./forms/chat/ChatNameField";
import UserList from "./chat/UserList";

interface CreateChatModalProps {
  isOpen: boolean;
  users: User[];
  currentUser: User | null;
  selectedUsers: number[];
  newChatName: string;
  onClose: () => void;
  onToggleUser: (userId: number) => void;
  onChatNameChange: (name: string) => void;
  onCreate: () => void;
}

export default function CreateChatModal({
  isOpen,
  users,
  currentUser,
  selectedUsers,
  newChatName,
  onClose,
  onToggleUser,
  onChatNameChange,
  onCreate,
}: CreateChatModalProps) {
  const handleCreate = () => {
    console.log("CreateChatModal: handleCreate called", { selectedUsers });
    onCreate();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Chat">
      <ChatNameField
        value={newChatName}
        onChange={(e) => onChatNameChange(e.target.value)}
      />

      <UserList
        users={users}
        currentUserId={currentUser?.id || null}
        selectedUserIds={selectedUsers}
        onToggleUser={onToggleUser}
      />

      <ModalActions
        onCancel={onClose}
        onConfirm={handleCreate}
        confirmText="Create"
        confirmDisabled={selectedUsers.length === 0}
      />
    </Modal>
  );
}

