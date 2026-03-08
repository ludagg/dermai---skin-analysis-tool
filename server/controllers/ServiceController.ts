import { Request, Response } from "express";
import { ServiceModel } from "../models/Service.js";

export const ServiceController = {
  getAll: (req: Request, res: Response) => {
    const services = ServiceModel.findAll();
    res.json(services);
  },

  getById: (req: Request, res: Response) => {
    const service = ServiceModel.findById(Number(req.params.id));
    if (!service) return res.status(404).json({ error: "Service not found" });
    res.json(service);
  },

  create: (req: Request, res: Response) => {
    const result = ServiceModel.create(req.body);
    res.status(201).json({ id: result.lastInsertRowid });
  }
};
