import { Router } from "express";
import { verifyFirebaseToken, requireRole } from "../middleware/auth.js";
import {
  getStats,
  getMembers,
  updateMemberRole,
  adminGetPlans,
  createPlan,
  updatePlan,
  deletePlan,
  adminGetPackages,
  createPackage,
  updatePackage,
  deletePackage,
  adminGetTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
  adminGetClasses,
  createClass,
  updateClass,
  deleteClass,
  adminGetProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  adminGetCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/adminController.js";

const router = Router();

// Every route below requires a valid token AND the admin role.
router.use(verifyFirebaseToken, requireRole("admin"));

router.get("/stats", getStats);

router.get("/members", getMembers);
router.patch("/members/:id/role", updateMemberRole);

router.get("/plans", adminGetPlans);
router.post("/plans", createPlan);
router.put("/plans/:id", updatePlan);
router.delete("/plans/:id", deletePlan);

router.get("/packages", adminGetPackages);
router.post("/packages", createPackage);
router.put("/packages/:id", updatePackage);
router.delete("/packages/:id", deletePackage);

router.get("/trainers", adminGetTrainers);
router.post("/trainers", createTrainer);
router.put("/trainers/:id", updateTrainer);
router.delete("/trainers/:id", deleteTrainer);

router.get("/classes", adminGetClasses);
router.post("/classes", createClass);
router.put("/classes/:id", updateClass);
router.delete("/classes/:id", deleteClass);

router.get("/products", adminGetProducts);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

router.get("/courses", adminGetCourses);
router.post("/courses", createCourse);
router.put("/courses/:id", updateCourse);
router.delete("/courses/:id", deleteCourse);

export default router;
