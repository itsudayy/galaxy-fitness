import { Router } from "express";
import { createCheckoutSession, verifyCheckoutSession } from "../controllers/checkoutController.js";
import { verifyFirebaseToken } from "../middleware/auth.js";

const router = Router();

router.post("/session", verifyFirebaseToken, createCheckoutSession);
router.get("/verify", verifyFirebaseToken, verifyCheckoutSession);

export default router;
