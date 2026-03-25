import { MongoClient, Collection, Db, ObjectId } from "mongodb";
import "dotenv/config";

export type TaskDoc = {
  _id?: ObjectId;
  text: string;
  done: boolean;
};

export const collections: { tasks: Collection<TaskDoc> } = {} as any;

export async function connectToDatabase() {
  const uri = process.env.DB_CONN_STRING;
  const dbName = process.env.DB_NAME;
  const collName = process.env.TASKS_COLLECTION_NAME;

  if (!uri) throw new Error("DB_CONN_STRING is missing");
  if (!dbName) throw new Error("DB_NAME is missing");
  if (!collName) throw new Error("TASKS_COLLECTION_NAME is missing");

  const client = new MongoClient(uri);
  await client.connect();               // <-- здесь может падать bad auth
  const db: Db = client.db(dbName);

  collections.tasks = db.collection<TaskDoc>(collName);

  console.log(`Connected to DB: ${db.databaseName}, collection: ${collections.tasks.collectionName}`);
  return client;
}