import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

// __dirname megoldása ES modulban
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Adatbázis elérési út
const dbPath = path.join(__dirname, "data", "database.sqlite");

// Kapcsolódás az adatbázishoz
let db;
try {
  db = new Database(dbPath);
  console.log("Adatbázis megnyitva:", dbPath);
} catch (err) {
  console.error("Hiba az adatbázis megnyitásakor:", err);
  process.exit(1); // Kilép, mert nem lehet adatbázist megnyitni
}

// Táblák létrehozása, ha nem léteznek
db.prepare(
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  )`
).run();

// Felhasználók lekérése
export const getAllUsers = () => {
  return db.prepare("SELECT id, email FROM users").all();
};

export const getUserById = (id) => {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
};

export const saveUser = (email, password) => {
  return db
    .prepare("INSERT INTO users (email, password) VALUES (?, ?)")
    .run(email, password);
};

export const updateUser = (id, email, password) => {
  return db
    .prepare("UPDATE users SET email = ?, password = ? WHERE id = ?")
    .run(email, password, id);
};

export const deleteUser = (id) => {
  return db.prepare("DELETE FROM users WHERE id = ?").run(id);
};

export const getUserByEmail = (email) => {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
};

export default db;
