import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { hasOrgPermission, requireOrgMember } from "@/app/lib/org-access";
import { isInvitationStillValid } from "@/app/lib/utils";
import { AppShell } from "@/app/components/app-shell";
import { Badge, roleBadgeVariant } from "@/app/components/ui/badge";
import { Card, CardTitle } from "@/app/components/ui/card";
import { PageHeader } from "@/app/components/ui/page-header";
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
      <div className="space-y-6">
        <PageHeader
          title="Invite people"
          description={`Invite teammates to join ${organization.name}.`}
          meta={<Badge variant={roleBadgeVariant(role)}>{role}</Badge>}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-1">
            <CardTitle className="mb-4">Send an invitation</CardTitle>
            <InviteForm organizationId={orgId} canInviteOwner={canInviteOwner} />
          </Card>

          <Card className="p-5 lg:col-span-2">
            <CardTitle className="mb-4">Pending invitations</CardTitle>
            <PendingInvitations invitations={pending} />
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
