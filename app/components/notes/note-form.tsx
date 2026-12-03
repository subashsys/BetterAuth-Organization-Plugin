"use client";

import { useActionState, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { createNoteAction } from "@/app/actions/note.actions";
import { Button } from "@/app/components/ui/button";
import { Textarea } from "@/app/components/ui/input";
import type { ActionResult } from "@/app/types";

export function NoteForm({ organizationId }: { organizationId: string }) {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    createNoteAction,
    null
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      <input type="hidden" name="organizationId" value={organizationId} />
      <div>
        <label
          htmlFor="note-content"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Note
        </label>
        <Textarea
          id="note-content"
          name="content"
          placeholder="Write a note..."
        />
      </div>
      {state && !state.ok ? (
        <p className="text-sm text-red-600">{state.error}</p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : null}
        {pending ? "Adding..." : "Add note"}
      </Button>
    </form>
  );
}
