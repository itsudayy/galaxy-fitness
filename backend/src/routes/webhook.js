import { Router } from "express";
import { handleStripeWebhook } from "../controllers/webhookController.js";

const router = Router();

// Note: raw body parsing is applied where this router is mounted in app.js,
// before the global express.json() middleware.
router.post("/stripe", handleStripeWebhook);

export default router;
