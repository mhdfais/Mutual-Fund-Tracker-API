import mongoose from "mongoose";

export interface IPortfolio extends Document{
    _id:mongoose.Types.ObjectId,
    userId:mongoose.Types.ObjectId,
    schemeCode:number,
    units:mongoose.Types.Decimal128,
    purchaseNav:mongoose.Types.Decimal128,
    purchaseDate:Date
}