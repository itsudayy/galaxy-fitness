import mongoose from "mongoose";

const trainerHireSchema = new mongoose.Schema(
  {
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    trainerId: { type: mongoose.Schema.Types.ObjectId, ref: "Trainer", required: true, index: true },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
    requestedAt: { type: Date, default: Date.now },
    respondedAt: Date,
  },
  { timestamps: true }
);

// DB-level guard (not just application logic): a member can't have two
// simultaneous pending/accepted requests with the same trainer, even under
// concurrent requests. A rejected request doesn't count, so re-requesting
// after rejection is allowed.
trainerHireSchema.index(
  { memberId: 1, trainerId: 1 },
  { unique: true, partialFilterExpression: { status: { $in: ["pending", "accepted"] } } }
);

export default mongoose.models.TrainerHire || mongoose.model("TrainerHire", trainerHireSchema);
