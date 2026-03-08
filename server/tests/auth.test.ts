import request from "supertest";
import express from "express";
import authRoutes from "../routes/auth.js";
import { initDB } from "../database.js";
import db from "../database.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth API", () => {
  beforeAll(() => {
    initDB();
    // Clear users for clean test
    db.prepare("DELETE FROM users").run();
  });

  it("should signup a new user", async () => {
    const res = await request(app)
      .post("/api/auth/signup")
      .send({
        email: "test@example.com",
        password: "password123",
        name: "Test User"
      });
    expect(res.status).toBe(201);
    expect(res.body.message).toBe("User created successfully");
  });

  it("should login the user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "password123"
      });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
    expect(res.body.user.email).toBe("test@example.com");
  });

  it("should fail login with wrong password", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "wrongpassword"
      });
    expect(res.status).toBe(401);
  });
});
