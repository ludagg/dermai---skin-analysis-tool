import { Router } from "express";
import { ProductController } from "../controllers/ProductController.js";

const router = Router();

router.get("/", ProductController.getAll);
router.get("/:id", ProductController.getById);
router.post("/", ProductController.create);
router.put("/:id", ProductController.update);
router.get("/:id/reviews", ProductController.getReviews);
router.post("/reviews", ProductController.postReview);

export default router;
