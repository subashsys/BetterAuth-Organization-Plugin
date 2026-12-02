import Link from "next/link";
import { SignOutButton } from "@/app/components/sign-out-button";
import { OrgNav } from "@/app/components/org-nav";

export function AppShell({
  email,
  organization,
  canInvite = false,
  children,
}: {
  email: string;
  organization?: { id: string; name: string };
  canInvite?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <header className="border-b border-gray-200 pb-4 mb-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/dashboard" className="text-xl font-semibold">
            Notes
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{email}</span>
            <SignOutButton />
          </div>
        </div>

        {organization ? (
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/dashboard"
                className="text-sm text-gray-500 hover:text-gray-900 shrink-0"
              >
                ← All organizations
              </Link>
              <span className="text-sm text-gray-900 truncate">
                {organization.name}
              </span>
            </div>
            <OrgNav organizationId={organization.id} canInvite={canInvite} />
          </div>
        ) : null}
      </header>

      <main>{children}</main>
    </div>
  );
}
