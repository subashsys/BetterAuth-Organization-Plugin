import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { Sidebar } from "@/app/components/sidebar";

export async function AppShell({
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
  const [session, organizations] = await Promise.all([
    auth.api.getSession({ headers: await headers() }),
    auth.api.listOrganizations({ headers: await headers() }),
  ]);

  const user = {
    name: session?.user.name ?? "",
    email: session?.user.email ?? email,
  };

  const orgList = organizations.map((org) => ({
    id: org.id,
    name: org.name,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        user={user}
        organizations={orgList}
        currentOrgId={organization?.id}
        canInvite={canInvite}
      />

      <div className="lg:pl-60">
        <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
