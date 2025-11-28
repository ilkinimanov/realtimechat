interface FormSectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function FormSection({ children, className = "" }: FormSectionProps) {
  return <div className={`space-y-4 ${className}`}>{children}</div>;
}

