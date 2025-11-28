import "../assets/components/LoginForm.css";
import { signUp } from "../services/AuthService";
import { useFormState } from "../hooks/useFormState";
import { useAuthForm } from "../hooks/useAuthForm";
import AuthFormLayout from "./forms/AuthFormLayout";
import FormButton from "./forms/FormButton";
import ErrorMessage from "./forms/ErrorMessage";
import LinkText from "./forms/LinkText";
import SignUpFormFields from "./forms/auth/SignUpFormFields";

interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

function SignUpForm() {
  const { formData, updateField } = useFormState<SignUpFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const { error, loading, handleSubmit } = useAuthForm(signUp, {
    successRedirect: "/chat",
    defaultErrorMessage: "Account creation failed",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleSubmit({
      email: formData.email,
      firstName: formData.firstName,
      lastName: formData.lastName,
      password: formData.password,
    });
  };

  return (
    <AuthFormLayout
      title="Sign Up"
      onSubmit={onSubmit}
      footer={
        <LinkText
          text="Already have an account?"
          linkText="Log in"
          to="/auth/login"
        />
      }
    >
      <ErrorMessage message={error} />

      <SignUpFormFields
        firstName={formData.firstName}
        lastName={formData.lastName}
        email={formData.email}
        password={formData.password}
        onFirstNameChange={(e) => updateField("firstName", e.target.value)}
        onLastNameChange={(e) => updateField("lastName", e.target.value)}
        onEmailChange={(e) => updateField("email", e.target.value)}
        onPasswordChange={(e) => updateField("password", e.target.value)}
      />

      <FormButton loading={loading} loadingText="Signing up..." fullWidth>
        Sign Up
      </FormButton>
    </AuthFormLayout>
  );
}

export default SignUpForm;
