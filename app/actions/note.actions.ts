"use server";

import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import { db } from "@/app/lib/db";
import { hasOrgPermission, requireOrgMember } from "@/app/lib/org-access";
import { createNote, deleteNote } from "@/app/services/note.service";
import { noteContentSchema } from "@/app/validations/note.schema";
import type { Note } from "@/app/models/note";
import type { ActionResult } from "@/app/types";

export async function createNoteAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const organizationId = formData.get("organizationId");
  if (typeof organizationId !== "string" || !organizationId) {
    return { ok: false, error: "Missing organization." };
  }

  const { session } = await requireOrgMember(organizationId);

  const canCreate = await hasOrgPermission(organizationId, {
    note: ["create"],
  });
  if (!canCreate) {
    return { ok: false, error: "You cannot create notes here." };
  }

  const parsed = noteContentSchema.safeParse(formData.get("content"));
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Note must be 1-500 characters.",
    };
  }

  await createNote(
    organizationId,
    session.user.id,
    session.user.name,
    parsed.data
  );

  revalidatePath(`/org/${organizationId}`);
  return { ok: true };
}

export async function deleteNoteAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const organizationId = formData.get("organizationId");
  const noteId = formData.get("noteId");

  if (typeof organizationId !== "string" || !organizationId) {
    return { ok: false, error: "Missing organization." };
  }
  if (typeof noteId !== "string" || !ObjectId.isValid(noteId)) {
    return { ok: false, error: "Missing note." };
  }

  const { session } = await requireOrgMember(organizationId);

  // Scoped to the organization: another org's note can never be loaded.
  const note = await db
    .collection<Note>("notes")
    .findOne({ organizationId, _id: new ObjectId(noteId) });

  if (!note) {
    return { ok: false, error: "Note not found." };
  }

  const [canDelete, canDeleteAny] = await Promise.all([
    hasOrgPermission(organizationId, { note: ["delete"] }),
    hasOrgPermission(organizationId, { note: ["deleteAny"] }),
  ]);

  const isAuthor = note.authorId === session.user.id;
  const allowed = (isAuthor && canDelete) || canDeleteAny;

  if (!allowed) {
    throw new Error("You are not allowed to delete this note.");
  }

  await deleteNote(organizationId, noteId);

  revalidatePath(`/org/${organizationId}`);
  return { ok: true };
}
