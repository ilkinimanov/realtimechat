import { useState } from "react";

export function useFormState<T extends Record<string, any>>(initialState: T) {
  const [formData, setFormData] = useState<T>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [loading, setLoading] = useState(false);

  const updateField = <K extends keyof T>(field: K, value: T[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const setFieldError = <K extends keyof T>(field: K, error: string | undefined) => {
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  const setAllErrors = (newErrors: Partial<Record<keyof T, string>>) => {
    setErrors(newErrors);
  };

  const reset = () => {
    setFormData(initialState);
    setErrors({});
    setLoading(false);
  };

  const resetErrors = () => {
    setErrors({});
  };

  return {
    formData,
    errors,
    loading,
    setLoading,
    updateField,
    setFieldError,
    setAllErrors,
    reset,
    resetErrors,
  };
}

