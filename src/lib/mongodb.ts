import { MongoClient } from "mongodb";

/** True when a real connection string is configured. Pages fall back to demo data when false. */
export const hasDb = Boolean(process.env.MONGODB_URI);

const g = globalThis as unknown as { _pgMongo?: MongoClient };

export const client =
  g._pgMongo ??
  (g._pgMongo = new MongoClient(process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017", {
    serverSelectionTimeoutMS: 4000,
  }));

export const db = client.db(process.env.MONGODB_DB || "infopanjabighor_db_user");
