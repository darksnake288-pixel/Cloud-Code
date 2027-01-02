import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { __snippetsPool?: Pool };

const ownConnectionString =
  process.env.SNIPPETS_POSTGRES_URL ?? process.env.SNIPPETS_DATABASE_URL;
const isPostgresUrl = (value: string | undefined): value is string =>
  Boolean(value && /^postgres(?:ql)?:\/\//.test(value));

if (ownConnectionString && !isPostgresUrl(ownConnectionString)) {
  console.warn(
    "SNIPPETS_POSTGRES_URL is not a PostgreSQL connection string (expected postgresql://...); using DATABASE_URL instead.",
  );
}

const connectionString = isPostgresUrl(ownConnectionString)
  ? ownConnectionString
  : process.env.DATABASE_URL;

const pool = globalForDb.__snippetsPool ?? new Pool({ connectionString });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__snippetsPool = pool;
}

export const db = drizzle(pool, { schema });
