import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { WishlistModel } from "../models/Wishlist.js";

export const WishlistController = {
  add: (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    const { productId } = req.body;
    WishlistModel.add(req.user.id, productId);
    res.status(201).json({ success: true });
  },

  get: (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    const items = WishlistModel.findByUserId(req.user.id);
    res.json(items);
  },

  remove: (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    WishlistModel.remove(req.user.id, Number(req.params.productId));
    res.json({ success: true });
  }
};
