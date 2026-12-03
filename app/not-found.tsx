import Link from "next/link";
import { SearchX } from "lucide-react";
import { EmptyState } from "@/app/components/ui/empty-state";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <EmptyState
          icon={<SearchX className="size-5" aria-hidden="true" />}
          title="Page not found"
          description="The page you are looking for does not exist or has been moved."
          action={
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
            >
              Go to dashboard
            </Link>
          }
        />
      </div>
    </div>
  );
}
