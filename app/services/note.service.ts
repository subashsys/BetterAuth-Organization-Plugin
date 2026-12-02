import { db } from "@/app/lib/db";
import type { Note } from "@/app/models/note";
import { ObjectId } from "mongodb";

const notes = db.collection<Note>("notes");

let indexReady: Promise<unknown> | null = null;

/** Lazily create the listing index. createIndex is idempotent. */
function ensureIndexes() {
  if (!indexReady) {
    indexReady = notes
      .createIndex({ organizationId: 1, createdAt: -1 })
      .catch(() => undefined);
  }
  return indexReady;
}

export async function listNotes(organizationId: string) {
  await ensureIndexes();
  return notes.find({ organizationId }).sort({ createdAt: -1 }).toArray();
}

export async function createNote(
  organizationId: string,
  authorId: string,
  authorName: string,
  content: string
) {
  await ensureIndexes();
  const result = await notes.insertOne({
    organizationId,
    authorId,
    authorName,
    content,
    createdAt: new Date(),
  });
  return result.insertedId;
}

export async function deleteNote(organizationId: string, noteId: string) {
  await notes.deleteOne({ organizationId, _id: new ObjectId(noteId) });
}
