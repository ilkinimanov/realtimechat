// ProtectedRoute.tsx
import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { verifyToken } from "../services/AuthService";
import Loading from "./Loading";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      try {
        await verifyToken();
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Token verification failed:", error); // Log the error
        setIsAuthenticated(false);
        // Optionally display an error message to the user
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/auth/login" />;
};

export default ProtectedRoute;
