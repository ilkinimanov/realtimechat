import FormField from "../FormField";

interface PasswordFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  label?: string;
  name?: string;
  id?: string;
  placeholder?: string;
  autoComplete?: string;
}

export default function PasswordField({
  value,
  onChange,
  error,
  required = false,
  label = "Password",
  name = "password",
  id,
  placeholder = "Enter your password",
  autoComplete = "current-password",
}: PasswordFieldProps) {
  return (
    <FormField
      type="password"
      label={label}
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      error={error}
      required={required}
      placeholder={placeholder}
      autoComplete={autoComplete}
    />
  );
}

