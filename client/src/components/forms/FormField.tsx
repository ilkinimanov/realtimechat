import React from "react";
import FormInput from "./FormInput";

interface FormFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "className"> {
  label: string;
  error?: string;
  containerClassName?: string;
  inputClassName?: string;
}

export default function FormField({
  label,
  error,
  containerClassName = "",
  inputClassName = "",
  ...props
}: FormFieldProps) {
  return (
    <FormInput
      label={label}
      error={error}
      containerClassName={containerClassName}
      className={inputClassName}
      {...props}
    />
  );
}

