import "../assets/components/LoginForm.css";
import useRedirectIfAuthenticated from "../hooks/useRedirectIfAuthenticated";
import { login } from "../services/AuthService";
import { useFormState } from "../hooks/useFormState";
import { useAuthForm } from "../hooks/useAuthForm";
import AuthFormLayout from "./forms/AuthFormLayout";
import FormButton from "./forms/FormButton";
import ErrorMessage from "./forms/ErrorMessage";
import LinkText from "./forms/LinkText";
import LoginFormFields from "./forms/auth/LoginFormFields";

interface LoginFormData {
  email: string;
  password: string;
}

function LoginForm() {
  useRedirectIfAuthenticated();

  const { formData, updateField } = useFormState<LoginFormData>({
    email: "",
    password: "",
  });

  const { error, loading, handleSubmit } = useAuthForm(login, {
    successRedirect: "/chat",
    defaultErrorMessage: "Invalid credentials",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleSubmit({ email: formData.email, password: formData.password });
  };

  return (
    <AuthFormLayout
      title="Login"
      onSubmit={onSubmit}
      footer={
        <LinkText
          text="Don't have an account?"
          linkText="Sign up"
          to="/auth/signup"
        />
      }
    >
      <ErrorMessage message={error} />

      <LoginFormFields
        email={formData.email}
        password={formData.password}
        onEmailChange={(e) => updateField("email", e.target.value)}
        onPasswordChange={(e) => updateField("password", e.target.value)}
      />

      <FormButton loading={loading} loadingText="Logging in..." fullWidth>
        Login
      </FormButton>
    </AuthFormLayout>
  );
}

export default LoginForm;
