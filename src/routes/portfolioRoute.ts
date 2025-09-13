import express from "express";
import tokenVerify from "../middlewares/tokenVerify";
import { validate } from "../middlewares/validate";
import { portfolioSchema } from "../validations/schema";
import {
  addPortfolio,
  getPortfolio,
  getPortfolioValue,
  removePortfolio,
} from "../controllers/portfolioController";

const router = express.Router();

const wrap = (fn: Function) => (req: express.Request, res: express.Response) =>
  fn(req, res);

router.post("/add", tokenVerify, validate(portfolioSchema), wrap(addPortfolio));
router.get("/list", tokenVerify, wrap(getPortfolio));
router.get("/value", tokenVerify, wrap(getPortfolioValue));
router.delete("/remove/:schemeCode", tokenVerify, wrap(removePortfolio));

export default router;
