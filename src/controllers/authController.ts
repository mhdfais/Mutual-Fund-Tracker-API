import { Request, Response } from "express";
import { errorHandler } from "../utils/handleError";
import HttpStatusCode from "../enums/httpStatusCodes";
import User from "../models/User";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt";

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res
        .status(HttpStatusCode.BAD_REQUEST)
        .json({ success: false, message: "name,email,password are required" });

    const userExist = await User.findOne({ email });
    if (userExist)
      return res
        .status(HttpStatusCode.BAD_REQUEST)
        .json({ success: false, message: "user already exists" });

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashPassword });

    const token = generateToken({
      _id: user._id.toString(),
      email: user.email,
    });

    res.status(HttpStatusCode.CREATED).json({
      success: true,
      message: "user created successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    errorHandler(err, res);
  }
};

export const signin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ success: false, message: "name and email is required" });

    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(HttpStatusCode.BAD_REQUEST)
        .json({ success: false, message: "user not found, please login" });

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch)
      return res
        .status(HttpStatusCode.BAD_REQUEST)
        .json({ success: false, message: "incorrect password" });

    const token = generateToken({
      _id: user._id.toString(),
      email: user.email,
    });
    res.json({
      success: true,
      message: "signin successfull",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    errorHandler(error, res);
  }
};
