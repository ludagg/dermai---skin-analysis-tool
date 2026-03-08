import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { initDB } from "./database.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import productRoutes from "./routes/products.js";
import serviceRoutes from "./routes/services.js";
import bookingRoutes from "./routes/bookings.js";
import wishlistRoutes from "./routes/wishlist.js";
import { ProductController } from "./controllers/ProductController.js";
import db from "./database.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize Database
initDB();

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/wishlist", wishlistRoutes);

// Compatibility route for original frontend
app.post("/api/reviews", ProductController.postReview);

// Original History routes
app.get("/api/history/:userId", (req, res) => {
  const { userId } = req.params;
  const history = db.prepare("SELECT * FROM analysis_history WHERE user_id = ? ORDER BY created_at DESC").all(userId);
  res.json(history);
});

app.post("/api/history", (req, res) => {
  const { userId, skinType, summary, insight, conditions, ingredients, imageUrl } = req.body;
  const insert = db.prepare("INSERT INTO analysis_history (user_id, skin_type, summary, insight, conditions, ingredients, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)");
  const result = insert.run(userId, skinType, summary, insight, JSON.stringify(conditions), JSON.stringify(ingredients), imageUrl);
  res.json({ id: result.lastInsertRowid });
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "../dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "../dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
