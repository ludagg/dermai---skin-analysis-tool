import db from "../database.js";

export interface User {
  id?: number;
  email: string;
  password?: string;
  name?: string;
  created_at?: string;
}

export const UserModel = {
  create: (user: User) => {
    const stmt = db.prepare("INSERT INTO users (email, password, name) VALUES (?, ?, ?)");
    return stmt.run(user.email, user.password, user.name);
  },
  findByEmail: (email: string): User | undefined => {
    return db.prepare("SELECT * FROM users WHERE email = ?").get(email) as User | undefined;
  },
  findById: (id: number): User | undefined => {
    return db.prepare("SELECT * FROM users WHERE id = ?").get(id) as User | undefined;
  }
};
