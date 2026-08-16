import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    coach: { type: String, required: true },
    schedule: { type: String, required: true }, // e.g. "Mon/Wed/Fri 6:00 AM"
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner" },
    durationMinutes: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0, default: 0 }, // 0 = free
    image: String,
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Class || mongoose.model("Class", classSchema);
