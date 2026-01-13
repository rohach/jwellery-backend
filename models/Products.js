import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    material: {
      type: String,
      enum: ["Gold", "Silver", "Diamond", "Platinum"],
      required: true,
    },
    purity: { type: String },
    weight: { type: Number, required: true },
    makingCharge: { type: Number, default: 0 },
    basePrice: { type: Number, required: true },
    finalPrice: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    images: [{ type: String }],
    isCustomizable: { type: Boolean, default: false },
    tags: [{ type: String }],
    isActive: { type: Boolean, default: true },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
