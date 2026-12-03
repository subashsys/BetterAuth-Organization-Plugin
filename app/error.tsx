"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { EmptyState } from "@/app/components/ui/empty-state";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <EmptyState
          icon={<AlertTriangle className="size-5" aria-hidden="true" />}
          title="Something went wrong"
          description="An unexpected error occurred. Please try again, or head back to your dashboard."
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button type="button" variant="secondary" onClick={reset}>
                Try again
              </Button>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
              >
                Go to dashboard
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
