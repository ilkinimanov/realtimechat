import FormField from "../FormField";

interface TextFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  label: string;
  name?: string;
  id?: string;
  placeholder?: string;
  containerClassName?: string;
}

export default function TextField({
  value,
  onChange,
  error,
  required = false,
  label,
  name,
  id,
  placeholder,
  containerClassName = "",
}: TextFieldProps) {
  return (
    <FormField
      type="text"
      label={label}
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      error={error}
      required={required}
      placeholder={placeholder}
      containerClassName={containerClassName}
    />
  );
}

