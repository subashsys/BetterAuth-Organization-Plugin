import Link from "next/link";
import { headers } from "next/headers";
import { ArrowRight, Building2, Mail, Users } from "lucide-react";
import { auth } from "@/app/lib/auth";
import { requireUser } from "@/app/lib/org-access";
import { isInvitationStillValid } from "@/app/lib/utils";
import { AppShell } from "@/app/components/app-shell";
import {
  getAvatarColor,
  getInitials,
} from "@/app/components/ui/avatar";
import { Badge, roleBadgeVariant } from "@/app/components/ui/badge";
import { Card } from "@/app/components/ui/card";
import { EmptyState } from "@/app/components/ui/empty-state";
import { PageHeader } from "@/app/components/ui/page-header";
import { CreateOrgForm } from "./create-org-form";
import { InvitationList, type PendingInvitation } from "./invitation-list";

const stats = [
  { key: "organizations", label: "Organizations", icon: Building2 },
  { key: "invitations", label: "Pending invitations", icon: Mail },
  { key: "owned", label: "Owned organizations", icon: Users },
] as const;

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

  const firstName =
    session.user.name?.trim().split(/\s+/)[0] || session.user.email;

  const statValues: Record<(typeof stats)[number]["key"], number> = {
    organizations: orgsWithRole.length,
    invitations: pendingInvitations.length,
    owned: orgsWithRole.filter((organization) => organization.role === "owner")
      .length,
  };

  return (
    <AppShell email={session.user.email}>
      <div className="space-y-8">
        <PageHeader
          title="Dashboard"
          description={`Welcome back, ${firstName}. Here's an overview of your organizations.`}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.key} className="flex items-center gap-4 p-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm text-gray-500">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {statValues[stat.key]}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900">
            Your organizations
          </h2>

          {orgsWithRole.length === 0 ? (
            <div className="space-y-4">
              <EmptyState
                icon={<Building2 className="size-5" aria-hidden="true" />}
                title="No organizations yet"
                description="Create your first organization to start collaborating with your team."
              />
              <CreateOrgForm />
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {orgsWithRole.map((organization) => (
                <li key={organization.id} className="flex">
                  <Card className="flex h-full w-full flex-col justify-between gap-4 p-4 transition-colors hover:border-gray-300">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-semibold ${getAvatarColor(
                          organization.name
                        )}`}
                      >
                        {getInitials(organization.name).slice(0, 1)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {organization.name}
                        </p>
                        <Badge
                          variant={roleBadgeVariant(organization.role)}
                          className="mt-1.5"
                        >
                          {organization.role}
                        </Badge>
                      </div>
                    </div>
                    <Link
                      href={`/org/${organization.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                    >
                      Open
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Card>
                </li>
              ))}
              <li className="flex">
                <CreateOrgForm />
              </li>
            </ul>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-900">
            Pending invitations
          </h2>
          <InvitationList invitations={pendingInvitations} />
        </section>
      </div>
    </AppShell>
  );
}
