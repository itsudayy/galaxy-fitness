import mongoose from "mongoose";

export const PRODUCT_CATEGORIES = [
  "shirts",
  "shorts",
  "belts",
  "bags",
  "bottles",
  "grips",
  "accessories",
];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, enum: PRODUCT_CATEGORIES, required: true },
    price: { type: Number, required: true, min: 0 },
    imageUrl: String,
    description: String,
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", productSchema);
