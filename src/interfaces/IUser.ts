import mongoose from "mongoose";
import { Roles } from "../enums/CommonEnums";

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  role: Roles.ADMIN | Roles.USER;
}
