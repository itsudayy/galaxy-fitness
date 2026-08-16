import mongoose from "mongoose";
import User from "../models/User.js";
import MembershipPlan from "../models/MembershipPlan.js";
import Package, { PACKAGE_FEATURES } from "../models/Package.js";
import Trainer from "../models/Trainer.js";
import UserMembership from "../models/UserMembership.js";
import Class from "../models/Class.js";
import Product, { PRODUCT_CATEGORIES } from "../models/Product.js";
import Course from "../models/Course.js";
import { expireLapsedMemberships } from "../lib/membershipExpiry.js";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

/* ---------------------------- Stats ---------------------------- */

export async function getStats(req, res, next) {
  try {
    await expireLapsedMemberships();

    const [totalMembers, totalTrainers, totalActiveMemberships, revenueAgg, tierDistribution] =
      await Promise.all([
        User.countDocuments({ role: "member" }),
        Trainer.countDocuments({ active: true }),
        UserMembership.countDocuments({ status: "active" }),
        UserMembership.aggregate([{ $group: { _id: null, total: { $sum: "$price" } } }]),
        UserMembership.aggregate([
          { $match: { status: "active" } },
          { $group: { _id: { name: "$name", refType: "$refType" }, count: { $sum: 1 } } },
          { $project: { _id: 0, name: "$_id.name", refType: "$_id.refType", count: 1 } },
          { $sort: { count: -1 } },
        ]),
      ]);

    res.json({
      totalMembers,
      totalTrainers,
      totalActiveMemberships,
      totalRevenue: revenueAgg[0]?.total || 0,
      tierDistribution,
    });
  } catch (err) {
    next(err);
  }
}

/* --------------------------- Members ---------------------------- */

export async function getMembers(req, res, next) {
  try {
    await expireLapsedMemberships();

    // Members catalog = actual members only. Trainers/admins are managed
    // through their own sections; a role change moves a user in/out of this
    // list automatically since it's filtered at query time, not just hidden.
    const users = await User.find({ role: "member" }).sort({ createdAt: -1 }).lean();
    const memberships = await UserMembership.find({ status: "active" }).lean();
    const membershipsByUser = new Map();
    for (const m of memberships) {
      const key = m.userId.toString();
      if (!membershipsByUser.has(key)) membershipsByUser.set(key, []);
      membershipsByUser.get(key).push({ name: m.name, refType: m.refType });
    }

    const result = users.map((u) => ({
      ...u,
      activeMemberships: membershipsByUser.get(u._id.toString()) || [],
    }));

    res.json(result);
  } catch (err) {
    next(err);
  }
}

// "admin" is deliberately excluded — the ONLY way to become admin is the
// secret-gated bootstrap endpoint (see authController.bootstrapAdmin). This
// endpoint can still demote an existing admin down to member/trainer, just
// never promote anyone up to admin.
const VALID_ROLES = ["member", "trainer"];

export async function updateMemberRole(req, res, next) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!isValidId(id)) return res.status(400).json({ message: "Invalid member id." });
    if (!VALID_ROLES.includes(role)) {
      return res.status(400).json({
        message: `role must be one of: ${VALID_ROLES.join(", ")}. Admin can only be granted via the bootstrap secret.`,
      });
    }
    if (id === req.user._id.toString()) {
      return res.status(400).json({ message: "You can't change your own role here." });
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true });
    if (!user) return res.status(404).json({ message: "Member not found." });

    // Promoting to trainer should make them immediately manageable as a
    // trainer, not require a separate manual "create + link" step. Auto-create
    // a draft profile (inactive until the admin fills in real details and
    // publishes it) if one doesn't already exist for this account.
    let trainerProfile = null;
    let trainerProfileCreated = false;
    if (role === "trainer") {
      trainerProfile = await Trainer.findOne({ userId: user._id });
      if (!trainerProfile) {
        trainerProfile = await Trainer.create({
          name: user.name,
          specialization: "General Fitness",
          bio: "New trainer profile — bio coming soon.",
          experienceYears: 0,
          active: false,
          userId: user._id,
        });
        trainerProfileCreated = true;
      }
    }

    res.json({ ...user.toObject(), trainerProfile, trainerProfileCreated });
  } catch (err) {
    next(err);
  }
}

/* ---------------------- Membership Plans CRUD ---------------------- */

function validatePlanInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (!body.name || typeof body.name !== "string") errors.push("name is required.");
    else data.name = body.name.trim();
  }
  if (!partial || body.durationMonths !== undefined) {
    const d = Number(body.durationMonths);
    if (!Number.isFinite(d) || d < 1 || d > 60) errors.push("durationMonths must be 1-60.");
    else data.durationMonths = d;
  }
  if (!partial || body.price !== undefined) {
    const p = Number(body.price);
    if (!Number.isFinite(p) || p < 0 || p > 100000) errors.push("price must be 0-100000.");
    else data.price = p;
  }
  if (body.description !== undefined) data.description = String(body.description).trim();
  if (body.tagline !== undefined) data.tagline = String(body.tagline).trim();
  if (body.includesClasses !== undefined) data.includesClasses = Boolean(body.includesClasses);
  if (body.featured !== undefined) data.featured = Boolean(body.featured);
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);

  return { errors, data };
}

export async function adminGetPlans(req, res, next) {
  try {
    const plans = await MembershipPlan.find().sort({ order: 1 });
    res.json(plans);
  } catch (err) {
    next(err);
  }
}

export async function createPlan(req, res, next) {
  try {
    const { errors, data } = validatePlanInput(req.body);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const plan = await MembershipPlan.create(data);
    res.status(201).json(plan);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A plan with these details already exists." });
    }
    next(err);
  }
}

export async function updatePlan(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid plan id." });

    const { errors, data } = validatePlanInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const plan = await MembershipPlan.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!plan) return res.status(404).json({ message: "Plan not found." });
    res.json(plan);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A plan with these details already exists." });
    }
    next(err);
  }
}

export async function deletePlan(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid plan id." });

    const plan = await MembershipPlan.findByIdAndDelete(id);
    if (!plan) return res.status(404).json({ message: "Plan not found." });
    res.json({ message: "Plan deleted.", id });
  } catch (err) {
    next(err);
  }
}

/* ------------------------ Packages CRUD ------------------------ */

function validatePackageInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (!body.name || typeof body.name !== "string") errors.push("name is required.");
    else data.name = body.name.trim();
  }
  if (!partial || body.price !== undefined) {
    const p = Number(body.price);
    if (!Number.isFinite(p) || p < 0 || p > 100000) errors.push("price must be 0-100000.");
    else data.price = p;
  }
  if (!partial || body.durationMonths !== undefined) {
    const d = Number(body.durationMonths);
    if (!Number.isFinite(d) || d < 1 || d > 60) errors.push("durationMonths must be 1-60.");
    else data.durationMonths = d;
  }
  if (body.features !== undefined) {
    if (!Array.isArray(body.features) || body.features.some((f) => !PACKAGE_FEATURES.includes(f))) {
      errors.push(`features must be an array from: ${PACKAGE_FEATURES.join(", ")}.`);
    } else data.features = body.features;
  }
  if (body.description !== undefined) data.description = String(body.description).trim();
  if (body.image !== undefined) data.image = String(body.image).trim();
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);

  return { errors, data };
}

export async function adminGetPackages(req, res, next) {
  try {
    const packages = await Package.find().sort({ order: 1 });
    res.json(packages);
  } catch (err) {
    next(err);
  }
}

export async function createPackage(req, res, next) {
  try {
    const { errors, data } = validatePackageInput(req.body);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const pkg = await Package.create(data);
    res.status(201).json(pkg);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A package with this name already exists." });
    }
    next(err);
  }
}

export async function updatePackage(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid package id." });

    const { errors, data } = validatePackageInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const pkg = await Package.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!pkg) return res.status(404).json({ message: "Package not found." });
    res.json(pkg);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A package with this name already exists." });
    }
    next(err);
  }
}

export async function deletePackage(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid package id." });

    const pkg = await Package.findByIdAndDelete(id);
    if (!pkg) return res.status(404).json({ message: "Package not found." });
    res.json({ message: "Package deleted.", id });
  } catch (err) {
    next(err);
  }
}

/* ------------------------ Trainers CRUD ------------------------ */

function validateTrainerInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (!body.name || typeof body.name !== "string") errors.push("name is required.");
    else data.name = body.name.trim();
  }
  if (!partial || body.specialization !== undefined) {
    if (!body.specialization || typeof body.specialization !== "string") {
      errors.push("specialization is required.");
    } else data.specialization = body.specialization.trim();
  }
  if (!partial || body.bio !== undefined) {
    if (!body.bio || typeof body.bio !== "string") errors.push("bio is required.");
    else data.bio = body.bio.trim();
  }
  if (!partial || body.photoUrl !== undefined) {
    if (!body.photoUrl || typeof body.photoUrl !== "string") errors.push("photoUrl is required.");
    else data.photoUrl = body.photoUrl.trim();
  }
  if (!partial || body.experienceYears !== undefined) {
    const e = Number(body.experienceYears);
    if (!Number.isFinite(e) || e < 0 || e > 60) errors.push("experienceYears must be 0-60.");
    else data.experienceYears = e;
  }
  if (body.rating !== undefined) {
    const r = Number(body.rating);
    if (!Number.isFinite(r) || r < 0 || r > 5) errors.push("rating must be 0-5.");
    else data.rating = r;
  }
  if (body.certifications !== undefined) {
    if (!Array.isArray(body.certifications)) errors.push("certifications must be an array.");
    else data.certifications = body.certifications.map(String);
  }
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);

  return { errors, data };
}

export async function adminGetTrainers(req, res, next) {
  try {
    const trainers = await Trainer.find().sort({ order: 1 }).populate("userId", "name email");
    res.json(trainers);
  } catch (err) {
    next(err);
  }
}

// Resolves the admin-typed "linkedUserEmail" field into a userId to set on
// the Trainer doc. Empty string explicitly unlinks; undefined leaves it
// untouched (so partial updates that don't mention it don't clear it).
async function resolveLinkedUser(body, errors) {
  if (body.linkedUserEmail === undefined) return undefined;
  if (body.linkedUserEmail === "") return null;

  const user = await User.findOne({ email: body.linkedUserEmail.trim() });
  if (!user) {
    errors.push(`No user found with email "${body.linkedUserEmail}".`);
    return undefined;
  }
  return user._id;
}

export async function createTrainer(req, res, next) {
  try {
    const { errors, data } = validateTrainerInput(req.body);
    const userId = await resolveLinkedUser(req.body, errors);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });
    if (userId !== undefined) data.userId = userId;

    const trainer = await Trainer.create(data);
    res.status(201).json(trainer);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        message: "That name or linked user is already used by another trainer.",
      });
    }
    next(err);
  }
}

export async function updateTrainer(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid trainer id." });

    const { errors, data } = validateTrainerInput(req.body, { partial: true });
    const userId = await resolveLinkedUser(req.body, errors);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });
    if (userId !== undefined) data.userId = userId;

    const trainer = await Trainer.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!trainer) return res.status(404).json({ message: "Trainer not found." });
    res.json(trainer);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        message: "That name or linked user is already used by another trainer.",
      });
    }
    next(err);
  }
}

export async function deleteTrainer(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid trainer id." });

    const trainer = await Trainer.findByIdAndDelete(id);
    if (!trainer) return res.status(404).json({ message: "Trainer not found." });
    res.json({ message: "Trainer deleted.", id });
  } catch (err) {
    next(err);
  }
}

/* -------------------------- Classes CRUD -------------------------- */

const VALID_DIFFICULTIES = ["beginner", "intermediate", "advanced"];

function validateClassInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (!body.name || typeof body.name !== "string") errors.push("name is required.");
    else data.name = body.name.trim();
  }
  if (!partial || body.description !== undefined) {
    if (!body.description || typeof body.description !== "string") errors.push("description is required.");
    else data.description = body.description.trim();
  }
  if (!partial || body.coach !== undefined) {
    if (!body.coach || typeof body.coach !== "string") errors.push("coach is required.");
    else data.coach = body.coach.trim();
  }
  if (!partial || body.schedule !== undefined) {
    if (!body.schedule || typeof body.schedule !== "string") errors.push("schedule is required.");
    else data.schedule = body.schedule.trim();
  }
  if (!partial || body.durationMinutes !== undefined) {
    const d = Number(body.durationMinutes);
    if (!Number.isFinite(d) || d < 1 || d > 300) errors.push("durationMinutes must be 1-300.");
    else data.durationMinutes = d;
  }
  if (body.price !== undefined) {
    const p = Number(body.price);
    if (!Number.isFinite(p) || p < 0 || p > 10000) errors.push("price must be 0-10000.");
    else data.price = p;
  }
  if (body.difficulty !== undefined) {
    if (!VALID_DIFFICULTIES.includes(body.difficulty)) {
      errors.push(`difficulty must be one of: ${VALID_DIFFICULTIES.join(", ")}.`);
    } else data.difficulty = body.difficulty;
  }
  if (body.image !== undefined) data.image = String(body.image).trim();
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);

  return { errors, data };
}

export async function adminGetClasses(req, res, next) {
  try {
    const classes = await Class.find().sort({ order: 1 });
    res.json(classes);
  } catch (err) {
    next(err);
  }
}

export async function createClass(req, res, next) {
  try {
    const { errors, data } = validateClassInput(req.body);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const cls = await Class.create(data);
    res.status(201).json(cls);
  } catch (err) {
    next(err);
  }
}

export async function updateClass(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid class id." });

    const { errors, data } = validateClassInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const cls = await Class.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!cls) return res.status(404).json({ message: "Class not found." });
    res.json(cls);
  } catch (err) {
    next(err);
  }
}

export async function deleteClass(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid class id." });

    const cls = await Class.findByIdAndDelete(id);
    if (!cls) return res.status(404).json({ message: "Class not found." });
    res.json({ message: "Class deleted.", id });
  } catch (err) {
    next(err);
  }
}

/* ------------------------- Products CRUD ------------------------- */

function validateProductInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (!body.name || typeof body.name !== "string") errors.push("name is required.");
    else data.name = body.name.trim();
  }
  if (!partial || body.category !== undefined) {
    if (!PRODUCT_CATEGORIES.includes(body.category)) {
      errors.push(`category must be one of: ${PRODUCT_CATEGORIES.join(", ")}.`);
    } else data.category = body.category;
  }
  if (!partial || body.price !== undefined) {
    const p = Number(body.price);
    if (!Number.isFinite(p) || p < 0 || p > 10000) errors.push("price must be 0-10000.");
    else data.price = p;
  }
  if (body.imageUrl !== undefined) data.imageUrl = String(body.imageUrl).trim();
  if (body.description !== undefined) data.description = String(body.description).trim();
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);

  return { errors, data };
}

export async function adminGetProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ order: 1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { errors, data } = validateProductInput(req.body);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const product = await Product.create(data);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid product id." });

    const { errors, data } = validateProductInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid product id." });

    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json({ message: "Product deleted.", id });
  } catch (err) {
    next(err);
  }
}

/* -------------------------- Courses CRUD -------------------------- */

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validateCourseInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.slug !== undefined) {
    if (!body.slug || typeof body.slug !== "string") errors.push("slug is required.");
    else data.slug = slugify(body.slug);
  }
  if (!partial || body.level !== undefined) {
    const lvl = Number(body.level);
    if (![1, 2].includes(lvl)) errors.push("level must be 1 or 2.");
    else data.level = lvl;
  }
  if (!partial || body.title !== undefined) {
    if (!body.title || typeof body.title !== "string") errors.push("title is required.");
    else data.title = body.title.trim();
  }
  if (!partial || body.description !== undefined) {
    if (!body.description || typeof body.description !== "string") errors.push("description is required.");
    else data.description = body.description.trim();
  }
  if (!partial || body.instructor !== undefined) {
    if (!body.instructor || typeof body.instructor !== "string") errors.push("instructor is required.");
    else data.instructor = body.instructor.trim();
  }
  if (!partial || body.duration !== undefined) {
    if (!body.duration || typeof body.duration !== "string") errors.push("duration is required.");
    else data.duration = body.duration.trim();
  }
  if (!partial || body.format !== undefined) {
    if (!body.format || typeof body.format !== "string") errors.push("format is required.");
    else data.format = body.format.trim();
  }
  if (!partial || body.price !== undefined) {
    const p = Number(body.price);
    if (!Number.isFinite(p) || p < 0 || p > 100000) errors.push("price must be 0-100000.");
    else data.price = p;
  }
  if (body.whatYoullLearn !== undefined) {
    if (!Array.isArray(body.whatYoullLearn)) errors.push("whatYoullLearn must be an array.");
    else data.whatYoullLearn = body.whatYoullLearn.map(String);
  }
  if (body.image !== undefined) data.image = String(body.image).trim();
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  if (body.active !== undefined) data.active = Boolean(body.active);

  return { errors, data };
}

export async function adminGetCourses(req, res, next) {
  try {
    const courses = await Course.find().sort({ order: 1 });
    res.json(courses);
  } catch (err) {
    next(err);
  }
}

export async function createCourse(req, res, next) {
  try {
    const { errors, data } = validateCourseInput(req.body);
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const course = await Course.create(data);
    res.status(201).json(course);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A course with this slug already exists." });
    }
    next(err);
  }
}

export async function updateCourse(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid course id." });

    const { errors, data } = validateCourseInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ message: errors.join(" ") });

    const course = await Course.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!course) return res.status(404).json({ message: "Course not found." });
    res.json(course);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A course with this slug already exists." });
    }
    next(err);
  }
}

export async function deleteCourse(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: "Invalid course id." });

    const course = await Course.findByIdAndDelete(id);
    if (!course) return res.status(404).json({ message: "Course not found." });
    res.json({ message: "Course deleted.", id });
  } catch (err) {
    next(err);
  }
}
