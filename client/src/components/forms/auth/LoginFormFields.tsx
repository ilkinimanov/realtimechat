import EmailField from "../fields/EmailField";
import PasswordField from "../fields/PasswordField";
import FormSection from "../FormSection";

interface LoginFormFieldsProps {
  email: string;
  password: string;
  onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  emailError?: string;
  passwordError?: string;
}

export default function LoginFormFields({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  emailError,
  passwordError,
}: LoginFormFieldsProps) {
  return (
    <FormSection>
      <EmailField
        value={email}
        onChange={onEmailChange}
        error={emailError}
        required
      />
      <PasswordField
        value={password}
        onChange={onPasswordChange}
        error={passwordError}
        required
        autoComplete="current-password"
      />
    </FormSection>
  );
}

