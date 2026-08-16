import mongoose from "mongoose";

const bmiProfileSchema = new mongoose.Schema(
  {
    age: Number,
    heightCm: Number,
    weightKg: Number,
    fitnessGoal: {
      type: String,
      enum: ["lose_weight", "build_muscle", "improve_endurance", "general_fitness"],
    },
    fitnessLevel: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
    },
    bmi: Number,
    recommendedPackage: { type: mongoose.Schema.Types.ObjectId, ref: "Package" },
    assessedAt: Date,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    firebaseUid: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["member", "trainer", "admin"], default: "member" },
    bmiProfile: bmiProfileSchema,
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
