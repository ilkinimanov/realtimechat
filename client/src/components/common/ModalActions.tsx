import React from "react";
import FormButton from "../forms/FormButton";

interface ModalActionsProps {
  onCancel: () => void;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  confirmDisabled?: boolean;
  confirmVariant?: "primary" | "secondary" | "danger";
}

export default function ModalActions({
  onCancel,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmDisabled = false,
  confirmVariant = "primary",
}: ModalActionsProps) {
  const handleConfirm = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirmDisabled) {
      onConfirm();
    }
  };

  return (
    <div className="flex justify-end gap-3 mt-4">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onCancel();
        }}
        className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition text-white"
      >
        {cancelText}
      </button>
      <FormButton
        type="button"
        onClick={handleConfirm}
        disabled={confirmDisabled}
        variant={confirmVariant}
      >
        {confirmText}
      </FormButton>
    </div>
  );
}

