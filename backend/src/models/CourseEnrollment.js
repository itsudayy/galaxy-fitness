import mongoose from "mongoose";

const courseEnrollmentSchema = new mongoose.Schema(
  {
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true, index: true },
    progress: { type: String, enum: ["enrolled", "completed"], default: "enrolled" },
    enrolledAt: { type: Date, default: Date.now },
    completedAt: Date,
  },
  { timestamps: true }
);

// A member can't enroll in the same course twice.
courseEnrollmentSchema.index({ memberId: 1, courseId: 1 }, { unique: true });

export default mongoose.models.CourseEnrollment ||
  mongoose.model("CourseEnrollment", courseEnrollmentSchema);
