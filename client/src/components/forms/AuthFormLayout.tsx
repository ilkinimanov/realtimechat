import React from "react";

interface AuthFormLayoutProps {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  className?: string;
}

export default function AuthFormLayout({
  title,
  children,
  footer,
  onSubmit,
  className = "",
}: AuthFormLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={onSubmit}
        className={`shadow-lg rounded-xl p-8 w-full max-w-sm space-y-6 bg-gray-800 border border-gray-700 ${className}`}
      >
        <h2 className="text-2xl font-semibold text-center text-white">{title}</h2>
        {children}
        {footer && <div className="mt-4">{footer}</div>}
      </form>
    </div>
  );
}

