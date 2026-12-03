import Link from "next/link";
import { UserPlus } from "lucide-react";
import { hasOrgPermission, requireOrgMember } from "@/app/lib/org-access";
import { listNotes } from "@/app/services/note.service";
import { AppShell } from "@/app/components/app-shell";
import { Badge, roleBadgeVariant } from "@/app/components/ui/badge";
import { Card, CardTitle } from "@/app/components/ui/card";
import { PageHeader } from "@/app/components/ui/page-header";
import { NoteForm } from "@/app/components/notes/note-form";
import { NoteList } from "@/app/components/notes/note-list";

export default async function OrgPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  const { session, organization, role } = await requireOrgMember(orgId);

  const [canCreateNote, canDeleteAnyNote, canInvite] = await Promise.all([
    hasOrgPermission(orgId, { note: ["create"] }),
    hasOrgPermission(orgId, { note: ["deleteAny"] }),
    hasOrgPermission(orgId, { invitation: ["create"] }),
  ]);

  const notes = await listNotes(orgId);

  const noteItems = notes.map((note) => ({
    id: String(note._id),
    content: note.content,
    authorName: note.authorName,
    createdAt: note.createdAt,
    canDelete: note.authorId === session.user.id || canDeleteAnyNote,
  }));

  return (
    <AppShell
      email={session.user.email}
      organization={{ id: organization.id, name: organization.name }}
      canInvite={canInvite}
    >
      <div className="space-y-6">
        <PageHeader
          title={organization.name}
          meta={
            <Badge variant={roleBadgeVariant(role)}>{role}</Badge>
          }
          action={
            canInvite ? (
              <Link
                href={`/org/${orgId}/invite`}
                className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
              >
                <UserPlus className="size-4" aria-hidden="true" />
                Invite people
              </Link>
            ) : null
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div
            className={
              canCreateNote ? "space-y-4 lg:col-span-2" : "space-y-4 lg:col-span-3"
            }
          >
            <h2 className="text-base font-semibold text-gray-900">Notes</h2>
            <NoteList organizationId={orgId} notes={noteItems} />
          </div>

          {canCreateNote ? (
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-8">
                <Card className="p-4">
                  <CardTitle className="mb-3">New note</CardTitle>
                  <NoteForm organizationId={orgId} />
                </Card>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
