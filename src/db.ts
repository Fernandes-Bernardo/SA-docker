import Database from "better-sqlite3";

// initialize db
const db = new Database("main.db");
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// user table
db.exec(`
CREATE TABLE IF NOT EXISTS USER (
    id integer primary key autoincrement,
    username text not null,
    age integer not null,
    role text not null
)
`);

export const preparedStatements = {
  getName: db.prepare("SELECT username FROM user WHERE id = ?"),
  getAge: db.prepare("SELECT age FROM user WHERE id = ?"),
  insertUser: db.prepare("INSERT into user (username, age, role) VALUES (?, ?, ?) "),
  getUser: db.prepare("SELECT * FROM user WHERE ID = ?"),
  getAllUsers: db.prepare("SELECT * FROM user"),
  insertRole: db.prepare("INSERT into role (name, description) VALUES (?, ?)"),
  getRole: db.prepare("SELECT * FROM role WHERE ID = ?")
};

export default db;