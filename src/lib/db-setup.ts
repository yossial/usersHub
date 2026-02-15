import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dir = path.join(process.cwd(), "data");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new Database(path.join(dir, "userhub.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    role       TEXT NOT NULL DEFAULT 'Viewer',
    status     TEXT NOT NULL DEFAULT 'Active',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

const count = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
if (count === 0) {
  const names = [
    "Alice Johnson", "Bob Smith", "Carol Williams", "David Brown", "Eve Davis",
    "Frank Miller", "Grace Wilson", "Henry Moore", "Ivy Taylor", "Jack Anderson",
    "Karen Thomas", "Leo Jackson", "Mia White", "Noah Harris", "Olivia Martin",
    "Paul Garcia", "Quinn Martinez", "Ruby Robinson", "Sam Clark", "Tina Lewis",
    "Uma Lee", "Vince Walker", "Wendy Hall", "Xander Allen", "Yara Young",
    "Zane King", "Aria Wright", "Blake Lopez", "Chloe Hill", "Derek Scott",
  ];
  const roles = ["Admin", "Editor", "Viewer"];
  const insert = db.prepare("INSERT INTO users (name, email, role, status, created_at) VALUES (?, ?, ?, ?, ?)");
  const batch = db.transaction(() => {
    names.forEach((name, i) => {
      const email = name.toLowerCase().replace(" ", ".") + "@example.com";
      const role = roles[i % 3];
      const status = i % 7 === 0 ? "Inactive" : "Active";
      const days = Math.floor(Math.random() * 180);
      const date = new Date(Date.now() - days * 86400000).toISOString();
      insert.run(name, email, role, status, date);
    });
  });
  batch();
  console.log("Seeded 30 users.");
}

console.log("Database ready.");
db.close();
