import { useEffect } from "react";
import { useNavigate } from "react-router";
import { verifyToken } from "../services/AuthService";

const useRedirectIfAuthenticated = (redirectTo: string = "/chat") => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await verifyToken();

        if (response.status === "success") {
          navigate(redirectTo);
        }
        // If verification fails, do nothing here - let user stay on page
      } catch (error) {
        // Do nothing on error - user is not authenticated, allow access to signup/login
      }
    };

    checkAuth();
  }, [navigate, redirectTo]);
};

export default useRedirectIfAuthenticated;
