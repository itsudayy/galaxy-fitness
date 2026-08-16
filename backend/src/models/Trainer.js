import mongoose from "mongoose";

const trainerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    experienceYears: { type: Number, required: true, min: 0 },
    certifications: [{ type: String }],
    rating: { type: Number, min: 0, max: 5, default: 5 },
    bio: { type: String, required: true },
    // Optional — a draft profile auto-created on role promotion won't have
    // one yet; ImageWithFallback renders a placeholder until admin sets it.
    photoUrl: { type: String },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
    // Links this public-facing profile to the actual login account (role:
    // "trainer") that manages it. Optional — a catalog entry can exist before
    // (or without) a real account; sparse so multiple unlinked trainers don't
    // collide on the unique index.
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, sparse: true },
  },
  { timestamps: true }
);

export default mongoose.models.Trainer || mongoose.model("Trainer", trainerSchema);
