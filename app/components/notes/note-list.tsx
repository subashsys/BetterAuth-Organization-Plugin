import { DeleteNoteButton } from "@/app/components/notes/delete-note-button";

export type NoteListItem = {
  id: string;
  content: string;
  authorName: string;
  createdAt: Date;
  canDelete: boolean;
};

export function NoteList({
  organizationId,
  notes,
}: {
  organizationId: string;
  notes: NoteListItem[];
}) {
  if (notes.length === 0) {
    return <p className="text-sm text-gray-500 py-4">No notes yet.</p>;
  }

  return (
    <ul>
      {notes.map((note) => (
        <li
          key={note.id}
          className="flex items-start justify-between gap-4 border-b border-gray-200 py-4"
        >
          <div className="space-y-1">
            <p className="text-sm">{note.content}</p>
            <p className="text-xs text-gray-500">
              {note.authorName} · {new Date(note.createdAt).toLocaleDateString()}
            </p>
          </div>
          {note.canDelete ? (
            <DeleteNoteButton organizationId={organizationId} noteId={note.id} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
