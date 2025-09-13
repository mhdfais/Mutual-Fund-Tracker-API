import mongoose, { Schema } from "mongoose";
import { IFundNavHistory } from "../interfaces/IFundNavHistory";
import { number } from "yup";

const fundNavHistory = new mongoose.Schema<IFundNavHistory>(
  {
    schemeCode: { type: Number, required: true },
    nav: { type: Number, required: true },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("FundNavHistory", fundNavHistory);
