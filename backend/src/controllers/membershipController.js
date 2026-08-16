import MembershipPlan from "../models/MembershipPlan.js";
import Package from "../models/Package.js";
import UserMembership from "../models/UserMembership.js";
import { computeBmi, bmiCategory, recommendPackage, buildReason } from "../lib/bmiRecommender.js";
import { expireLapsedMemberships } from "../lib/membershipExpiry.js";

export async function getPlans(req, res, next) {
  try {
    const plans = await MembershipPlan.find({ active: true }).sort({ order: 1 });
    res.json(plans);
  } catch (err) {
    next(err);
  }
}

export async function getPackages(req, res, next) {
  try {
    const packages = await Package.find({ active: true }).sort({ order: 1 });
    res.json(packages);
  } catch (err) {
    next(err);
  }
}

export async function getMyMemberships(req, res, next) {
  try {
    await expireLapsedMemberships({ userId: req.user._id });

    const memberships = await UserMembership.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(memberships);
  } catch (err) {
    next(err);
  }
}

const VALID_GOALS = ["lose_weight", "build_muscle", "improve_endurance", "general_fitness"];
const VALID_LEVELS = ["beginner", "intermediate", "advanced"];

export async function bmiRecommend(req, res, next) {
  try {
    const age = Number(req.body.age);
    const heightCm = Number(req.body.heightCm);
    const weightKg = Number(req.body.weightKg);
    const { fitnessGoal, fitnessLevel } = req.body;

    const errors = [];
    if (!Number.isFinite(age) || age < 10 || age > 100) {
      errors.push("Age must be a number between 10 and 100.");
    }
    if (!Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250) {
      errors.push("Height must be a number between 100 and 250 cm.");
    }
    if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 300) {
      errors.push("Weight must be a number between 20 and 300 kg.");
    }
    if (!VALID_GOALS.includes(fitnessGoal)) {
      errors.push(`fitnessGoal must be one of: ${VALID_GOALS.join(", ")}.`);
    }
    if (!VALID_LEVELS.includes(fitnessLevel)) {
      errors.push(`fitnessLevel must be one of: ${VALID_LEVELS.join(", ")}.`);
    }

    if (errors.length) {
      return res.status(400).json({ message: errors.join(" ") });
    }

    const bmi = computeBmi(heightCm, weightKg);
    const bmiCat = bmiCategory(bmi);

    const packages = await Package.find({ active: true });
    const { package: recommended, score } = recommendPackage(packages, {
      bmiCat,
      fitnessLevel,
      fitnessGoal,
    });
    const reason = buildReason({ bmiCat, fitnessLevel, fitnessGoal, recommended });

    if (req.user) {
      req.user.bmiProfile = {
        age,
        heightCm,
        weightKg,
        fitnessGoal,
        fitnessLevel,
        bmi,
        recommendedPackage: recommended?._id,
        assessedAt: new Date(),
      };
      await req.user.save();
    }

    res.json({
      bmi,
      bmiCategory: bmiCat,
      needScore: score,
      recommendedPackage: recommended,
      reason,
      disclaimer: "This is a general recommendation based on your inputs, not medical advice.",
      saved: Boolean(req.user),
    });
  } catch (err) {
    next(err);
  }
}
