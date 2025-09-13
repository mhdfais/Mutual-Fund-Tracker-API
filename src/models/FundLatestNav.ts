import mongoose from "mongoose";
import { IFundLatestNav } from "../interfaces/IFundLatestNav";
import { number } from "yup";

const fundLatestNavScheme = new mongoose.Schema<IFundLatestNav>(
  {
    schemeCode: { type: Number, required: true, unique: true },
    nav: { type: mongoose.Schema.Types.Decimal128, required: true },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("FundLatestNav", fundLatestNavScheme);
