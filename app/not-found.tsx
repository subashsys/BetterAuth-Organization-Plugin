import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold mb-4">Page not found.</h1>
      <p className="text-sm text-gray-500 mb-6">
        The page you are looking for does not exist.
      </p>
      <Link href="/dashboard" className="text-sm underline">
        Go to dashboard
      </Link>
    </div>
  );
}
