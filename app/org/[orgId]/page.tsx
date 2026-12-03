import { hasOrgPermission, requireOrgMember } from "@/app/lib/org-access";
import { listNotes } from "@/app/services/note.service";
import { AppShell } from "@/app/components/app-shell";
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
      <div className="space-y-8">
        <div>
          <h1 className="text-xl font-semibold flex items-center gap-3">
            {organization.name}
            <span className="text-xs border border-gray-300 rounded px-2 py-0.5 text-gray-700">
              {role}
            </span>
          </h1>
        </div>

        {canCreateNote ? (
          <section className="space-y-3">
            <h2 className="text-base font-semibold">Add a note</h2>
            <NoteForm organizationId={orgId} />
          </section>
        ) : null}

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Notes</h2>
          <NoteList organizationId={orgId} notes={noteItems} />
        </section>
      </div>
    </AppShell>
  );
}
