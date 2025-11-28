import SignUpForm from "../components/SignUpForm";
import useRedirectIfAuthenticated from "../hooks/useRedirectIfAuthenticated";

function SignUpPage() {
  useRedirectIfAuthenticated();
  return <SignUpForm />;
}

export default SignUpPage;
