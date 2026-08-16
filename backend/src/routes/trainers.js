import { Router } from "express";
import { getTrainers, getTrainerById } from "../controllers/trainerController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", getTrainers);
router.get("/:id", optionalAuth, getTrainerById);

export default router;
