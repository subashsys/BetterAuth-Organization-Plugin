import { ObjectId } from "mongodb";

export type Note = {
  _id?: ObjectId;
  organizationId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: Date;
};
