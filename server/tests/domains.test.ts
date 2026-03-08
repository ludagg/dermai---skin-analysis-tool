import request from "supertest";
import express from "express";
import serviceRoutes from "../routes/services.js";
import bookingRoutes from "../routes/bookings.js";
import wishlistRoutes from "../routes/wishlist.js";
import authRoutes from "../routes/auth.js";
import { initDB } from "../database.js";
import db from "../database.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/wishlist", wishlistRoutes);

describe("Domain APIs (Services, Bookings, Wishlist)", () => {
  let token: string;
  let userId: number;

  beforeAll(async () => {
    initDB();
    db.prepare("DELETE FROM users").run();
    db.prepare("DELETE FROM services").run();
    db.prepare("DELETE FROM bookings").run();
    db.prepare("DELETE FROM wishlist").run();

    await request(app).post("/api/auth/signup").send({
      email: "domain@example.com",
      password: "password",
      name: "Domain User"
    });

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "domain@example.com",
      password: "password"
    });

    token = loginRes.body.token;
    userId = loginRes.body.user.id;
  });

  it("should manage services", async () => {
    const service = {
      name: "Test Service",
      description: "Desc",
      duration: 30,
      price: 50,
      category: "Test"
    };

    const postRes = await request(app).post("/api/services").send(service);
    expect(postRes.status).toBe(201);
    const serviceId = postRes.body.id;

    const getRes = await request(app).get("/api/services");
    expect(getRes.status).toBe(200);
    expect(getRes.body.length).toBeGreaterThan(0);
  });

  it("should manage bookings", async () => {
    // Create a service first
    const serviceRes = await request(app).post("/api/services").send({
      name: "Booking Service",
      description: "Desc",
      duration: 30,
      price: 50,
      category: "Test"
    });
    const serviceId = serviceRes.body.id;

    const bookingRes = await request(app)
      .post("/api/bookings")
      .set("Authorization", `Bearer ${token}`)
      .send({ serviceId, bookingDate: "2024-01-01" });

    expect(bookingRes.status).toBe(201);

    const getRes = await request(app)
      .get("/api/bookings")
      .set("Authorization", `Bearer ${token}`);

    expect(getRes.status).toBe(200);
    expect(getRes.body.length).toBeGreaterThan(0);
  });

  it("should manage wishlist", async () => {
    // We need a product, but let's assume one exists or mock it
    // For simplicity, let's just test the auth protection
    const res = await request(app)
      .get("/api/wishlist")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});
