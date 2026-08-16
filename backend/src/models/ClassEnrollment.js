import mongoose from "mongoose";

const classEnrollmentSchema = new mongoose.Schema(
  {
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true, index: true },
    enrolledAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// A member can't enroll in the same class twice.
classEnrollmentSchema.index({ memberId: 1, classId: 1 }, { unique: true });

export default mongoose.models.ClassEnrollment ||
  mongoose.model("ClassEnrollment", classEnrollmentSchema);
