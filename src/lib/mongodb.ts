import { MongoClient } from "mongodb";

// Кешуємо клієнт, щоб не відкривати нові з’єднання на кожен запит чи hot reload
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

export function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Не задано змінну MONGODB_URI");
  globalForMongo.mongoClient ??= new MongoClient(uri, { maxPoolSize: 10 });
  return globalForMongo.mongoClient;
}

export function getDb() {
  return getClient().db(process.env.MONGODB_DB ?? "slivtsia");
}
