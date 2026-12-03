import type { ReactNode } from "react";
import { LayoutGrid } from "lucide-react";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <div className="mb-6 flex flex-col items-center gap-2">
        <span className="flex size-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <LayoutGrid className="size-5" aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold text-gray-900">Notes</span>
      </div>

      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
        {subtitle ? (
          <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>

      {footer ? (
        <div className="mt-4 w-full max-w-sm text-center text-sm text-gray-500">
          {footer}
        </div>
      ) : null}
    </main>
  );
}
