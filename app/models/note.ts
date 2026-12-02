export type Note = {
  _id?: string;
  organizationId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: Date;
};
