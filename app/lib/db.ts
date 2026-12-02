import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI ?? process.env.MONGODB_URL;

const client = new MongoClient(uri!);

const globalWithMongo = globalThis as typeof globalThis & { _mongo?: MongoClient };

export const db = (globalWithMongo._mongo ?? client).db();

if (process.env.NODE_ENV !== "production") globalWithMongo._mongo = client;
