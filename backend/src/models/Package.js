import mongoose from "mongoose";

export const PACKAGE_FEATURES = [
  "personal_trainer",
  "nutrition_guidance",
  "custom_workout_plan",
  "daily_sessions",
  "food_and_drinks",
  "progress_tracking",
  "weekly_check_ins",
  "extra_facilities",
  "priority_classes",
  "personal_care",
];

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    description: String,
    features: [{ type: String, enum: PACKAGE_FEATURES }],
    durationMonths: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true },
    image: String,
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Package || mongoose.model("Package", packageSchema);
