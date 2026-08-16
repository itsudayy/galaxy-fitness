import { Router } from "express";
import { getClasses, enrollInClass, getMyEnrollments } from "../controllers/classController.js";
import { verifyFirebaseToken } from "../middleware/auth.js";

const router = Router();

router.get("/", getClasses);
router.post("/enroll", verifyFirebaseToken, enrollInClass);
router.get("/enrollments/me", verifyFirebaseToken, getMyEnrollments);

export default router;
