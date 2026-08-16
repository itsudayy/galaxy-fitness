import { Router } from "express";
import {
  getPlans,
  getPackages,
  bmiRecommend,
  getMyMemberships,
} from "../controllers/membershipController.js";
import { optionalAuth, verifyFirebaseToken } from "../middleware/auth.js";

const router = Router();

router.get("/plans", getPlans);
router.get("/packages", getPackages);
router.post("/bmi-recommend", optionalAuth, bmiRecommend);
router.get("/me", verifyFirebaseToken, getMyMemberships);

export default router;
