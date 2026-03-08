import { Router } from "express";
import { WishlistController } from "../controllers/WishlistController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

router.post("/", authMiddleware, WishlistController.add);
router.get("/", authMiddleware, WishlistController.get);
router.delete("/:productId", authMiddleware, WishlistController.remove);

export default router;
