import { Router } from "express";
import { syncUser, getMe, bootstrapAdmin } from "../controllers/authController.js";
import { verifyFirebaseToken } from "../middleware/auth.js";

const router = Router();

router.post("/sync", syncUser);
router.get("/me", verifyFirebaseToken, getMe);
router.post("/bootstrap-admin", verifyFirebaseToken, bootstrapAdmin);

export default router;
