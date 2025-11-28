import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getCurrentUser } from "../services/AuthService";
import type User from "../types/Entities/User";
import type { AuthProviderProps } from "../types/Props/AuthProviderProps";
import type { AuthContextType } from "../types/Context/AuthContextTypes";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(async () => {
    try {
      setIsLoading(true);
      const user = await getCurrentUser();
      setCurrentUser(user);
    } catch (error) {
      // Token is invalid or doesn't exist
      setCurrentUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  // Listen for storage changes (when tokens are added/removed in other tabs)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "access" || e.key === "refresh") {
        loadUser();
      }
    };

    // Listen for custom auth events (same tab)
    const handleAuthChange = () => {
      loadUser();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth-change", handleAuthChange);
    
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, [loadUser]);

  const clearUser = useCallback(() => {
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser, clearUser, loadUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
