import TextField from "./TextField";

interface NameFieldsProps {
  firstName: string;
  lastName: string;
  onFirstNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  firstNameError?: string;
  lastNameError?: string;
  required?: boolean;
}

export default function NameFields({
  firstName,
  lastName,
  onFirstNameChange,
  onLastNameChange,
  firstNameError,
  lastNameError,
  required = false,
}: NameFieldsProps) {
  return (
    <div className="flex gap-2">
      <TextField
        label="First Name"
        name="firstName"
        value={firstName}
        onChange={onFirstNameChange}
        error={firstNameError}
        required={required}
        containerClassName="w-1/2"
      />
      <TextField
        label="Last Name"
        name="lastName"
        value={lastName}
        onChange={onLastNameChange}
        error={lastNameError}
        required={required}
        containerClassName="w-1/2"
      />
    </div>
  );
}

