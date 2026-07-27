import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/db/schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Copy .env.example to .env.local and configure Postgres."
  );
}

const isLocal =
  connectionString.includes("localhost") ||
  connectionString.includes("127.0.0.1");

// Serverless-friendly: disable prepared statements for Neon/pgbouncer.
const client = postgres(connectionString, {
  max: 1,
  ssl: isLocal ? false : "require",
  prepare: false,
});

export const db = drizzle(client, { schema });
