import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  pizzaHubMongoClient?: MongoClient;
};

export function getMongoConnection() {
  const uri = process.env.MONGODB_URI;
  const databaseName = process.env.MONGODB_DB;

  if (!uri) {
    throw new Error("MONGODB_URI must be configured before using authentication.");
  }
  if (!databaseName) {
    throw new Error("MONGODB_DB must be configured before using authentication.");
  }

  const client =
    globalForMongo.pizzaHubMongoClient ??
    new MongoClient(uri);

  globalForMongo.pizzaHubMongoClient = client;

  return {
    client,
    database: client.db(databaseName),
  };
}
