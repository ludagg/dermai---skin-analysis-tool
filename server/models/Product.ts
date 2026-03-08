import db from "../database.js";

export interface Product {
  id?: number;
  name: string;
  brand: string;
  category: string;
  description: string;
  ingredients: string;
  image_url: string;
  price: number;
  rating: number;
  reviews: number;
  tags: string;
}

export const ProductModel = {
  findAll: () => {
    return db.prepare("SELECT * FROM products").all() as Product[];
  },
  findById: (id: number) => {
    return db.prepare("SELECT * FROM products WHERE id = ?").get(id) as Product | undefined;
  },
  create: (product: Product) => {
    const stmt = db.prepare(`
      INSERT INTO products (name, brand, category, description, ingredients, image_url, price, rating, reviews, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      product.name, product.brand, product.category, product.description,
      product.ingredients, product.image_url, product.price, product.rating,
      product.reviews, product.tags
    );
  },
  update: (id: number, product: Partial<Product>) => {
    const keys = Object.keys(product);
    const setClause = keys.map(key => `${key} = ?`).join(", ");
    const stmt = db.prepare(`UPDATE products SET ${setClause} WHERE id = ?`);
    return stmt.run(...Object.values(product), id);
  },
  delete: (id: number) => {
    return db.prepare("DELETE FROM products WHERE id = ?").run(id);
  }
};
