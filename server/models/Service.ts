import db from "../database.js";

export interface Service {
  id?: number;
  name: string;
  description: string;
  duration: number;
  price: number;
  category: string;
}

export const ServiceModel = {
  findAll: () => {
    return db.prepare("SELECT * FROM services").all() as Service[];
  },
  findById: (id: number) => {
    return db.prepare("SELECT * FROM services WHERE id = ?").get(id) as Service | undefined;
  },
  create: (service: Service) => {
    const stmt = db.prepare("INSERT INTO services (name, description, duration, price, category) VALUES (?, ?, ?, ?, ?)");
    return stmt.run(service.name, service.description, service.duration, service.price, service.category);
  }
};
