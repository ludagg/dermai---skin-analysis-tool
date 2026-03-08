import { Router } from "express";
import { BookingController } from "../controllers/BookingController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

router.post("/", authMiddleware, BookingController.create);
router.get("/", authMiddleware, BookingController.getUserBookings);

export default router;
