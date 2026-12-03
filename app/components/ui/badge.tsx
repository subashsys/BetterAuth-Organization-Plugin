import type { ReactNode } from "react";

type Variant = "neutral" | "indigo" | "green" | "amber" | "red";

const variants: Record<Variant, string> = {
  neutral: "border-gray-200 bg-gray-100 text-gray-700",
  indigo: "border-indigo-100 bg-indigo-50 text-indigo-700",
  green: "border-emerald-100 bg-emerald-50 text-emerald-700",
  amber: "border-amber-100 bg-amber-50 text-amber-700",
  red: "border-red-100 bg-red-50 text-red-700",
};

export function roleBadgeVariant(role: string): Variant {
  if (role === "owner") return "indigo";
  if (role === "admin") return "amber";
  return "neutral";
}

export function Badge({
  variant = "neutral",
  className = "",
  children,
}: {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
