import type User from "../Entities/User";

export type AuthContextType = {
  currentUser: User | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
  clearUser: () => void;
  loadUser: () => Promise<void>;
  isLoading: boolean;
};
