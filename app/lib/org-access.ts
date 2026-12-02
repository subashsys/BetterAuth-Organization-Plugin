import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import type { OrgPermissions } from "@/app/lib/permissions";

export async function requireUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return session;
}

export async function requireOrgMember(orgId: string) {
  const session = await requireUser();

  const organization = await auth.api
    .getFullOrganization({
      query: { organizationId: orgId },
      headers: await headers(),
    })
    .catch(() => null);

  if (!organization) notFound();

  const member = organization.members.find(
    (entry) => entry.userId === session.user.id
  );

  if (!member) notFound();

  return { session, organization, role: member.role };
}

export async function hasOrgPermission(
  orgId: string,
  permissions: OrgPermissions
) {
  try {
    const result = await auth.api.hasPermission({
      headers: await headers(),
      body: {
        organizationId: orgId,
        permissions,
      },
    });
    return result.success;
  } catch {
    return false;
  }
}
