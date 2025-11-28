import FormField from "../FormField";

interface EmailFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  label?: string;
  name?: string;
  id?: string;
  placeholder?: string;
}

export default function EmailField({
  value,
  onChange,
  error,
  required = false,
  label = "Email",
  name = "email",
  id,
  placeholder = "Enter your email",
}: EmailFieldProps) {
  return (
    <FormField
      type="email"
      label={label}
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      error={error}
      required={required}
      placeholder={placeholder}
    />
  );
}

