import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { hasOrgPermission, requireOrgMember } from "@/app/lib/org-access";
import { isInvitationStillValid } from "@/app/lib/utils";
import { AppShell } from "@/app/components/app-shell";
import { InviteForm } from "./invite-form";
import { PendingInvitations } from "./pending-invitations";

export default async function InvitePage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  const { session, organization, role } = await requireOrgMember(orgId);

  const [canInvite, canInviteOwner] = await Promise.all([
    hasOrgPermission(orgId, { invitation: ["create"] }),
    hasOrgPermission(orgId, { organization: ["delete"] }),
  ]);

  if (!canInvite) notFound();

  const invitations = await auth.api.listInvitations({
    query: { organizationId: orgId },
    headers: await headers(),
  });

  const pending = invitations
    .filter(
      (invitation) =>
        invitation.status === "pending" &&
        isInvitationStillValid(invitation.expiresAt)
    )
    .map((invitation) => ({
      id: invitation.id,
      email: invitation.email,
      role: invitation.role,
    }));

  return (
    <AppShell
      email={session.user.email}
      organization={{ id: organization.id, name: organization.name }}
      canInvite
    >
      <div className="space-y-8">
        <div>
          <h1 className="text-xl font-semibold flex items-center gap-3">
            Invite people
            <span className="text-xs border border-gray-300 rounded px-2 py-0.5 text-gray-700">
              {role}
            </span>
          </h1>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Send an invitation</h2>
          <InviteForm organizationId={orgId} canInviteOwner={canInviteOwner} />
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Pending invitations</h2>
          <PendingInvitations invitations={pending} />
        </section>
      </div>
    </AppShell>
  );
}
