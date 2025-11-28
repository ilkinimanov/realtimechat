import { Link } from "react-router";

interface LinkTextProps {
  text: string;
  linkText: string;
  to: string;
  className?: string;
}

export default function LinkText({ text, linkText, to, className = "" }: LinkTextProps) {
  return (
    <p className={`text-sm text-center text-gray-300 ${className}`}>
      {text}{" "}
      <Link to={to} className="text-blue-400 hover:text-blue-300 hover:underline">
        {linkText}
      </Link>
    </p>
  );
}

