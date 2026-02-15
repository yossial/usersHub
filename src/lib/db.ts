import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "userhub.db");

function open() {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  return db;
}

const g = globalThis as unknown as { __db?: Database.Database };
export const db = g.__db ?? open();
if (process.env.NODE_ENV !== "production") g.__db = db;
