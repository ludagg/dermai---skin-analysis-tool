import { Request, Response } from "express";
import { ProductModel } from "../models/Product.js";
import db from "../database.js";

export const ProductController = {
  getAll: (req: Request, res: Response) => {
    const products = ProductModel.findAll();
    res.json(products);
  },

  getById: (req: Request, res: Response) => {
    const product = ProductModel.findById(Number(req.params.id));
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  },

  create: (req: Request, res: Response) => {
    const result = ProductModel.create(req.body);
    res.status(201).json({ id: result.lastInsertRowid });
  },

  update: (req: Request, res: Response) => {
    ProductModel.update(Number(req.params.id), req.body);
    res.json({ success: true });
  },

  getReviews: (req: Request, res: Response) => {
    const reviews = db.prepare("SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC").all(req.params.id);
    res.json(reviews);
  },

  postReview: (req: Request, res: Response) => {
    const { productId, userName, rating, comment } = req.body;
    db.prepare("INSERT INTO reviews (product_id, user_name, rating, comment) VALUES (?, ?, ?, ?)")
      .run(productId, userName, rating, comment);

    const stats = db.prepare("SELECT COUNT(*) as count, AVG(rating) as avgRating FROM reviews WHERE product_id = ?")
      .get(productId) as { count: number, avgRating: number };

    db.prepare("UPDATE products SET rating = ?, reviews = ? WHERE id = ?")
      .run(stats.avgRating.toFixed(1), stats.count, productId);

    res.json({ success: true, newRating: stats.avgRating.toFixed(1), newReviews: stats.count });
  }
};
