import { db } from "./db";
import type { User, UsersPage } from "@/types";

// ── Read ──

export function getUsers(search = "", role = "", page = 1, limit = 8): UsersPage {
  const where: string[] = [];
  const params: unknown[] = [];

  if (search) {
    where.push("(name LIKE ? OR email LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }
  if (role) {
    where.push("role = ?");
    params.push(role);
  }

  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const total = (
    db.prepare(`SELECT COUNT(*) as c FROM users ${clause}`).get(...params) as { c: number }
  ).c;
  const offset = (page - 1) * limit;
  const data = db
    .prepare(`SELECT * FROM users ${clause} ORDER BY id DESC LIMIT ? OFFSET ?`)
    .all(...params, limit, offset) as User[];

  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export function getUserById(id: number): User | null {
  return (db.prepare("SELECT * FROM users WHERE id = ?").get(id) as User) ?? null;
}

// ── Write ──

export function createUser(data: Omit<User, "id" | "created_at">): User {
  const r = db
    .prepare("INSERT INTO users (name, email, role, status) VALUES (?, ?, ?, ?)")
    .run(data.name, data.email, data.role, data.status);
  return getUserById(Number(r.lastInsertRowid))!;
}

export function updateUser(id: number, data: Partial<Omit<User, "id" | "created_at">>): User | null {
  const fields: string[] = [];
  const params: unknown[] = [];
  for (const [k, v] of Object.entries(data)) {
    if (v !== undefined) { fields.push(`${k} = ?`); params.push(v); }
  }
  if (!fields.length) return getUserById(id);
  params.push(id);
  db.prepare(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`).run(...params);
  return getUserById(id);
}

export function deleteUser(id: number): boolean {
  return db.prepare("DELETE FROM users WHERE id = ?").run(id).changes > 0;
}

// ── Stats ──

export function getStats() {
  const total = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  const active = (db.prepare("SELECT COUNT(*) as c FROM users WHERE status='Active'").get() as { c: number }).c;
  const roles = db.prepare("SELECT role, COUNT(*) as count FROM users GROUP BY role").all() as { role: string; count: number }[];
  return { total, active, inactive: total - active, roles };
}
