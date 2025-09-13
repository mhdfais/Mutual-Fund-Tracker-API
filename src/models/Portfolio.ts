import mongoose from "mongoose";
import { IPortfolio } from "../interfaces/IPortfolio";

const portfolioSchema = new mongoose.Schema<IPortfolio>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    schemeCode: { type: Number, required: true },
    units: { type: mongoose.Schema.Types.Decimal128, required: true },
    purchaseNav: { type: mongoose.Schema.Types.Decimal128, required: true },
    purchaseDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", portfolioSchema);
