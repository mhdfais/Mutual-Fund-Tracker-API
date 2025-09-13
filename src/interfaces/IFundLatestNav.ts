import mongoose from "mongoose";

export interface IFundLatestNav extends Document{
    _id:mongoose.Schema.Types.ObjectId
    schemeCode:number,
    nav:mongoose.Schema.Types.Decimal128,
    date:Date
}