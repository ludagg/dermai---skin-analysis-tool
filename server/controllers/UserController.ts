import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { UserModel } from "../models/User.js";

export const UserController = {
  getProfile: (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });

    const user = UserModel.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  }
};
