import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import AuthError from "../errors/AuthError";
import AppError from "../errors/AppError";

interface UseAuthFormOptions {
  onSuccess?: () => void;
  successRedirect?: string;
  defaultErrorMessage?: string;
}

export function useAuthForm<T extends (...args: any[]) => Promise<any>>(
  authFunction: T,
  options: UseAuthFormOptions = {}
) {
  const navigate = useNavigate();
  const auth = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { onSuccess, successRedirect, defaultErrorMessage = "Unexpected error occurred" } = options;

  const handleSubmit = async (...args: Parameters<T>) => {
    setError(null);
    setLoading(true);

    try {
      const response = await authFunction(...args);

      // Handle token storage if response contains tokens
      if (response?.data) {
        const { accessToken, refreshToken, access, refresh } = response.data;
        
        if (accessToken || access) {
          localStorage.setItem("access", accessToken || access);
        }
        if (refreshToken || refresh) {
          localStorage.setItem("refresh", refreshToken || refresh);
        }
        
        // Reload user after storing tokens
        if (auth?.loadUser) {
          await auth.loadUser();
        } else {
          // Dispatch custom event if auth context not available
          window.dispatchEvent(new Event("auth-change"));
        }
      }

      if (onSuccess) {
        onSuccess();
      } else if (successRedirect) {
        navigate(successRedirect);
      }

      return response;
    } catch (error) {
      let errorMessage = defaultErrorMessage;
      
      if (error instanceof AuthError) {
        errorMessage = "Authentication failed";
      } else if (error instanceof AppError) {
        errorMessage = error.message;
      }

      setError(errorMessage);
      // Don't throw error, let the component handle it via error state
    } finally {
      setLoading(false);
    }
  };

  return {
    error,
    loading,
    handleSubmit,
    setError,
  };
}

