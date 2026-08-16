import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    level: { type: Number, enum: [1, 2], required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    duration: { type: String, required: true }, // e.g. "2 days"
    format: { type: String, required: true }, // e.g. "In-person" or "Hybrid — 1 day in-person + online"
    whatYoullLearn: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    image: String,
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Course || mongoose.model("Course", courseSchema);
