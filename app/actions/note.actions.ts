"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { db } from "@/app/lib/db";
import { auth } from "@/app/lib/auth";
import { createNote, deleteNote } from "@/app/services/note.service";
import { validateNoteContent } from "@/app/validations/note.schema";

async function requireSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized.");

  const orgId = session.session.activeOrganizationId;
  if (!orgId) throw new Error("No active organization.");

  return { session, orgId };
}

export async function createNoteAction(formData: FormData) {
  const { session, orgId } = await requireSession();

  const content = formData.get("content");
  if (!validateNoteContent(content)) {
    throw new Error("Note must be 1-500 characters.");
  }

  await createNote(orgId, session.user.id, content);
  revalidatePath("/dashboard");
}

export async function deleteNoteAction(formData: FormData) {
  const { session, orgId } = await requireSession();

  const noteId = formData.get("noteId");
  if (typeof noteId !== "string" || !ObjectId.isValid(noteId)) {
    throw new Error("Missing note.");
  }

  // The organizationId filter means users can never touch another org's notes
  const note = await db.collection("notes").findOne({
    organizationId: orgId,
    _id: new ObjectId(noteId),
  });
  if (!note) throw new Error("Note not found.");

  const member = await auth.api.getActiveMember({ headers: await headers() });
  const isAdmin = member?.role === "owner" || member?.role === "admin";

  if (note.authorId !== session.user.id && !isAdmin) {
    throw new Error("Not allowed.");
  }

  await deleteNote(orgId, noteId);
  revalidatePath("/dashboard");
}