import FormInput from "../FormInput";

interface ChatNameFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

export default function ChatNameField({
  value,
  onChange,
  error,
}: ChatNameFieldProps) {
  return (
    <FormInput
      type="text"
      placeholder="Chat name (optional)"
      value={value}
      onChange={onChange}
      error={error}
      className="bg-gray-700 text-white border-gray-600"
    />
  );
}

