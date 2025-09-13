import mongoose from "mongoose";
import { IUser } from "../interfaces/IUser";
import { Roles } from "../enums/CommonEnums";

const userScheme = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: Object.values(Roles),
      default: Roles.USER,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userScheme);
