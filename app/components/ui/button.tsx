import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger-text" | "danger-icon";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 disabled:opacity-50";

const variants = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700",
  secondary:
    "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50",
  ghost: "text-gray-500 hover:bg-gray-100 hover:text-gray-900",
  "danger-text": "text-red-600 hover:bg-red-50",
  "danger-icon":
    "text-gray-400 hover:bg-red-50 hover:text-red-600",
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}
