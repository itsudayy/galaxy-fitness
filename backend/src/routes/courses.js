import { Router } from "express";
import {
  getCourses,
  getCourseBySlug,
  enrollInCourse,
  completeEnrollment,
  getMyEnrollments,
} from "../controllers/courseController.js";
import { verifyFirebaseToken } from "../middleware/auth.js";

const router = Router();

router.get("/", getCourses);
router.get("/enrollments/me", verifyFirebaseToken, getMyEnrollments);
router.post("/enroll", verifyFirebaseToken, enrollInCourse);
router.patch("/enrollments/:id/complete", verifyFirebaseToken, completeEnrollment);
router.get("/:slug", getCourseBySlug);

export default router;
