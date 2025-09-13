import mongoose from "mongoose";

export interface IFundNavHistory extends Document {
  _id: mongoose.Schema.Types.ObjectId;
  schemeCode: number;
  nav: number;
  date: Date;
}
