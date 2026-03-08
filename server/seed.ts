import db, { initDB } from "./database.js";

initDB();

const count = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare("INSERT INTO products (name, brand, category, description, ingredients, image_url, price, rating, reviews, tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

  const seedProducts = [
    ["10% Niacinamide + Zinc Serum", "The Ordinary", "Serum", "High-strength vitamin and mineral blemish formula.", "Niacinamide, Zinc PCA", "https://picsum.photos/seed/ordinary-n/400/400", 12.90, 4.7, 10420, "Best Seller, Oil Control"],
    ["Hyaluronic Acid 2% + B5", "The Ordinary", "Serum", "A hydration support formula with ultra-pure, vegan hyaluronic acid.", "Hyaluronic Acid, Vitamin B5", "https://picsum.photos/seed/ordinary-h/400/400", 10.50, 4.6, 22140, "Top Rated, Hydration"],
    ["Ceramide Barrier Moisturizer", "CeraVe", "Moisturizer", "Restores the protective skin barrier with essential ceramides.", "Ceramides, Hyaluronic Acid, Niacinamide", "https://picsum.photos/seed/cerave-m/400/400", 18.99, 4.8, 15300, "Minimalist, Editor's Pick"],
    ["2% BHA Liquid Exfoliant", "Paula's Choice", "Exfoliant", "Unclogs pores, smooths wrinkles, and evens skin tone.", "Salicylic Acid, Green Tea Extract", "https://picsum.photos/seed/paula-bha/400/400", 34.00, 4.8, 12890, "Cult Favorite"],
    ["Centella Calming Essence", "Some By Mi", "Essence", "Soothes irritated skin and strengthens the skin barrier.", "Centella Asiatica, Tranexamic Acid", "https://picsum.photos/seed/somebymi/400/400", 22.00, 4.5, 8740, "Soothing"],
    ["Mineral SPF 50 Daily Sunscreen", "EltaMD", "Sunscreen", "Broad-spectrum protection for sensitive and acne-prone skin.", "Zinc Oxide, Niacinamide", "https://picsum.photos/seed/eltamd/400/400", 39.00, 4.9, 5230, "Derm Recommended"],
    ["Gentle Foaming Cleanser", "La Roche-Posay", "Cleanser", "Removes impurities while maintaining skin's natural pH.", "Ceramides, Glycerin", "https://picsum.photos/seed/laroche-c/400/400", 16.50, 4.6, 15230, "Gentle"],
    ["Advanced Retinoid 2%", "The Ordinary", "Treatment", "Reduces the appearance of fine lines and general skin aging.", "Retinoid, Squalane", "https://picsum.photos/seed/ordinary-r/400/400", 11.80, 4.4, 7220, "Anti-Aging"]
  ];

  for (const p of seedProducts) {
    insert.run(...p);
  }
  console.log("Products seeded!");
}

const serviceCount = db.prepare("SELECT COUNT(*) as count FROM services").get() as { count: number };
if (serviceCount.count === 0) {
  const insertService = db.prepare("INSERT INTO services (name, description, duration, price, category) VALUES (?, ?, ?, ?, ?)");
  const seedServices = [
    ["Skin Consultation", "30-minute virtual skin assessment with a dermatologist.", 30, 50.00, "Consultation"],
    ["Deep Cleansing Facial", "Professional cleansing treatment for all skin types.", 60, 85.00, "Treatment"],
    ["Acne Management Plan", "Specialized routine and consultation for acne-prone skin.", 45, 120.00, "Treatment"]
  ];

  for (const s of seedServices) {
    insertService.run(...s);
  }
  console.log("Services seeded!");
}
