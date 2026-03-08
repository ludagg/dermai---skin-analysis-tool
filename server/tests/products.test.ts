import request from "supertest";
import express from "express";
import productRoutes from "../routes/products.js";
import { initDB } from "../database.js";
import db from "../database.js";

const app = express();
app.use(express.json());
app.use("/api/products", productRoutes);

describe("Products API", () => {
  beforeAll(() => {
    initDB();
    db.prepare("DELETE FROM products").run();
  });

  it("should create and fetch products", async () => {
    const newProduct = {
      name: "Test Serum",
      brand: "Test Brand",
      category: "Serum",
      description: "A test serum",
      ingredients: "Water, Glycerin",
      image_url: "http://example.com/image.jpg",
      price: 10.99,
      rating: 4.5,
      reviews: 10,
      tags: "test"
    };

    const postRes = await request(app)
      .post("/api/products")
      .send(newProduct);
    expect(postRes.status).toBe(201);
    expect(postRes.body).toHaveProperty("id");

    const getRes = await request(app).get("/api/products");
    expect(getRes.status).toBe(200);
    expect(getRes.body.length).toBeGreaterThan(0);
    expect(getRes.body[0].name).toBe("Test Serum");
  });
});
