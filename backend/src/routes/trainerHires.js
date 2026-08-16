import { Router } from "express";
import {
  createHireRequest,
  getMyHireRequests,
  getMyTrainees,
  respondToHireRequest,
} from "../controllers/trainerHireController.js";
import { verifyFirebaseToken, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(verifyFirebaseToken);

// Member side
router.post("/", createHireRequest);
router.get("/me", getMyHireRequests);

// Trainer side
router.get("/trainer/me", requireRole("trainer"), getMyTrainees);
router.patch("/:id/respond", requireRole("trainer"), respondToHireRequest);

export default router;
