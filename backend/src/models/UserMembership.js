import mongoose from "mongoose";

const userMembershipSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    refType: { type: String, enum: ["plan", "package"], required: true },
    refId: { type: mongoose.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    durationMonths: { type: Number, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["active", "expired", "cancelled"], default: "active" },
    stripeSessionId: { type: String, required: true, unique: true },
    stripePaymentIntent: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.UserMembership ||
  mongoose.model("UserMembership", userMembershipSchema);
