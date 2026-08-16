import mongoose from "mongoose";

const membershipPlanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    tagline: String,
    durationMonths: { type: Number, required: true },
    price: { type: Number, required: true },
    includesClasses: { type: Boolean, default: false },
    // Explicit "MOST POPULAR" indicator — replaces the old tier==='six_month'
    // check so the badge isn't tied to any hardcoded plan identity.
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.MembershipPlan ||
  mongoose.model("MembershipPlan", membershipPlanSchema);
