import "../assets/pages/LoginPage.css";
import LoginForm from "../components/LoginForm";
import useRedirectIfAuthenticated from "../hooks/useRedirectIfAuthenticated";

function LoginPage() {
  useRedirectIfAuthenticated("/chat");
  return <LoginForm />;
}

export default LoginPage;
