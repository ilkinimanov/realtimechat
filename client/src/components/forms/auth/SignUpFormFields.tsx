import NameFields from "../fields/NameFields";
import EmailField from "../fields/EmailField";
import PasswordField from "../fields/PasswordField";
import FormSection from "../FormSection";

interface SignUpFormFieldsProps {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  onFirstNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  firstNameError?: string;
  lastNameError?: string;
  emailError?: string;
  passwordError?: string;
}

export default function SignUpFormFields({
  firstName,
  lastName,
  email,
  password,
  onFirstNameChange,
  onLastNameChange,
  onEmailChange,
  onPasswordChange,
  firstNameError,
  lastNameError,
  emailError,
  passwordError,
}: SignUpFormFieldsProps) {
  return (
    <FormSection>
      <NameFields
        firstName={firstName}
        lastName={lastName}
        onFirstNameChange={onFirstNameChange}
        onLastNameChange={onLastNameChange}
        firstNameError={firstNameError}
        lastNameError={lastNameError}
        required
      />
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
        autoComplete="new-password"
      />
    </FormSection>
  );
}

