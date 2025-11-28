import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  className = "",
}: ModalProps) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "w-80",
    md: "w-96",
    lg: "w-[500px]",
    xl: "w-[600px]",
  };

  return (
    <div
      className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center z-10"
      onClick={onClose}
    >
      <div
        className={`bg-gray-800 p-6 rounded-lg ${sizeClasses[size]} space-y-4 border border-gray-700 max-h-[80vh] overflow-auto ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-2 text-white">{title}</h2>
        {children}
      </div>
    </div>
  );
}

