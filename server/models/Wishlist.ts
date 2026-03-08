import db from "../database.js";

export interface WishlistItem {
  id?: number;
  user_id: number;
  product_id: number;
  created_at?: string;
}

export const WishlistModel = {
  add: (userId: number, productId: number) => {
    const stmt = db.prepare("INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)");
    return stmt.run(userId, productId);
  },
  findByUserId: (userId: number) => {
    return db.prepare(`
      SELECT w.*, p.name, p.brand, p.price, p.image_url
      FROM wishlist w
      JOIN products p ON w.product_id = p.id
      WHERE w.user_id = ?
    `).all(userId);
  },
  remove: (userId: number, productId: number) => {
    return db.prepare("DELETE FROM wishlist WHERE user_id = ? AND product_id = ?").run(userId, productId);
  }
};
