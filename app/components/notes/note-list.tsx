import { DeleteNoteButton } from "@/app/components/notes/delete-note-button";
import { Avatar } from "@/app/components/ui/avatar";
import { EmptyState } from "@/app/components/ui/empty-state";
import { StickyNote } from "lucide-react";

export type NoteListItem = {
  id: string;
  content: string;
  authorName: string;
  createdAt: Date;
  canDelete: boolean;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function NoteList({
  organizationId,
  notes,
}: {
  organizationId: string;
  notes: NoteListItem[];
}) {
  if (notes.length === 0) {
    return (
      <EmptyState
        icon={<StickyNote className="size-5" aria-hidden="true" />}
        title="No notes yet"
        description="Notes you and your team add will show up here."
      />
    );
  }

  return (
    <ul className="space-y-4">
      {notes.map((note) => (
        <li key={note.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <Avatar name={note.authorName} size="sm" />
              <span className="truncate text-sm font-medium text-gray-900">
                {note.authorName}
              </span>
              <span className="shrink-0 text-xs text-gray-500">
                · {dateFormatter.format(new Date(note.createdAt))}
              </span>
            </div>
            {note.canDelete ? (
              <DeleteNoteButton organizationId={organizationId} noteId={note.id} />
            ) : null}
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-700">
            {note.content}
          </p>
        </li>
      ))}
    </ul>
  );
}
