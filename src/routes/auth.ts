import express from "express";
import { validate } from "../middlewares/validate";
import { registerSchema } from "../validations/schema";
import { signin, signup } from "../controllers/authController";

const router = express.Router();

router.post("/signup", validate(registerSchema), signup);
router.post("/signin", signin);

export default router;
