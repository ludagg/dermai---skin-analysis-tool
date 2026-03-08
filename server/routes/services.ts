import { Router } from "express";
import { ServiceController } from "../controllers/ServiceController.js";

const router = Router();

router.get("/", ServiceController.getAll);
router.get("/:id", ServiceController.getById);
router.post("/", ServiceController.create);

export default router;
