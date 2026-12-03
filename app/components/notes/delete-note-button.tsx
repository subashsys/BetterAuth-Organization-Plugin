"use client";

import { useActionState } from "react";
import { Trash2 } from "lucide-react";
import { deleteNoteAction } from "@/app/actions/note.actions";
import { Button } from "@/app/components/ui/button";
import type { ActionResult } from "@/app/types";

export function DeleteNoteButton({
  organizationId,
  noteId,
}: {
  organizationId: string;
  noteId: string;
}) {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    deleteNoteAction,
    null
  );

  return (
    <div className="flex flex-col items-end gap-1">
      <form action={formAction}>
        <input type="hidden" name="organizationId" value={organizationId} />
        <input type="hidden" name="noteId" value={noteId} />
        <Button
          type="submit"
          variant="danger-icon"
          disabled={pending}
          aria-label="Delete note"
          title="Delete note"
          className="px-2"
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </Button>
      </form>
      {state && !state.ok ? (
        <p className="text-xs text-red-600 text-right">{state.error}</p>
      ) : null}
    </div>
  );
}
