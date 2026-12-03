import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { auth } from "@/app/lib/auth";

export default async function HomePage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) redirect("/dashboard");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <div className="mb-6 flex flex-col items-center gap-2">
        <span className="flex size-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <LayoutGrid className="size-5" aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold text-gray-900">Notes</span>
      </div>

      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
        <h1 className="text-lg font-semibold text-gray-900">
          Shared notes for your team
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Organize notes with your organization, all in one place.
        </p>
        <div className="mt-6 flex gap-2">
          <Link
            href="/login"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
          >
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
