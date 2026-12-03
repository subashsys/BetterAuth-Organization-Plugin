import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { requireUser } from "@/app/lib/org-access";
import { isInvitationStillValid } from "@/app/lib/utils";
import { AppShell } from "@/app/components/app-shell";
import { CreateOrgForm } from "./create-org-form";
import { InvitationList, type PendingInvitation } from "./invitation-list";

export default async function DashboardPage() {
  const session = await requireUser();

  const organizations = await auth.api.listOrganizations({
    headers: await headers(),
  });

  const orgsWithRole = await Promise.all(
    organizations.map(async (organization) => {
      const { role } = await auth.api.getActiveMemberRole({
        query: { organizationId: organization.id },
        headers: await headers(),
      });
      return { id: organization.id, name: organization.name, role };
    })
  );

  // Server-side call: pass the email as the query parameter instead of the
  // session cookie so invitations are looked up for the signed-in user.
  const invitations = await auth.api.listUserInvitations({
    query: { email: session.user.email },
  });

  const pendingInvitations: PendingInvitation[] = invitations
    .filter(
      (invitation) =>
        invitation.status === "pending" &&
        isInvitationStillValid(invitation.expiresAt)
    )
    .map((invitation) => ({
      id: invitation.id,
      organizationName: invitation.organizationName ?? "Organization",
      role: invitation.role,
    }));

  return (
    <AppShell email={session.user.email}>
      <div className="space-y-8">
        <div>
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Your organizations and invitations.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Your organizations</h2>
          {orgsWithRole.length === 0 ? (
            <p className="text-sm text-gray-500">
              You don&apos;t belong to any organization yet.
            </p>
          ) : (
            <ul>
              {orgsWithRole.map((organization) => (
                <li
                  key={organization.id}
                  className="flex items-start justify-between gap-4 border-b border-gray-200 py-4"
                >
                  <div className="space-y-2">
                    <p className="text-sm font-medium">{organization.name}</p>
                    <span className="text-xs border border-gray-300 rounded px-2 py-0.5 text-gray-700">
                      {organization.role}
                    </span>
                  </div>
                  <Link
                    href={`/org/${organization.id}`}
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Open
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Create organization</h2>
          <CreateOrgForm />
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Pending invitations</h2>
          <InvitationList invitations={pendingInvitations} />
        </section>
      </div>
    </AppShell>
  );
}
