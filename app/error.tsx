"use client";

import Link from "next/link";
import { Button } from "@/app/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold mb-4">Something went wrong.</h1>
      <p className="text-sm text-gray-500 mb-6">Please try again.</p>
      <div className="flex gap-3">
        <Button type="button" variant="secondary" onClick={reset}>
          Try again
        </Button>
        <Link href="/dashboard" className="text-sm underline self-center">
          Go to dashboard
        </Link>
      </div>
    </div>
  );
}
