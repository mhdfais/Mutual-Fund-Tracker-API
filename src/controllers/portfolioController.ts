import { Request, Response } from "express";
import { errorHandler } from "../utils/handleError";
import Portfolio from "../models/Portfolio";
import HttpStatusCode from "../enums/httpStatusCodes";
import mongoose from "mongoose";
import dayjs from "dayjs";
import FundNavHistory from "../models/FundNavHistory";

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
  };
}

export const addPortfolio = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { schemaCode, units, purchaseNav } = req.body;
    const holding = await Portfolio.create({
      userId: req.user.id,
      schemaCode,
      units,
      purchaseNav,
    });
    res
      .status(HttpStatusCode.CREATED)
      .json({ message: "added successfully", holding });
  } catch (error) {
    errorHandler(error, res);
  }
};

export const getPortfolio = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const holdings = await Portfolio.find({ userId: req.user.id });
    res.json({ holdings });
  } catch (error) {
    errorHandler(error, res);
  }
};

export const getPortfolioValue = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const pipeline = [
      { $match: { userId } },
      {
        $lookup: {
          from: "FundLatestNav",
          localField: "schemeCode",
          foreignField: "schemeCode",
          as: "latestNav",
        },
      },
      { $unwind: { path: "$latestNav", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          schemeCode: 1,
          units: 1,
          purchaseNav: 1,
          investedValue: {
            $multiply: [{ $toDouble: "$units" }, { $toDouble: "$purchaseNav" }],
          },
          currentValue: {
            $multiply: [
              { $toDouble: "$units" },
              { $toDouble: "$latestNav.nav" },
            ],
          },
        },
      },
      {
        $group: {
          _id: null,
          totalInvestment: { $sum: "$investedValue" },
          currentValue: { $sum: "$currentValue" },
          holdings: {
            $push: {
              schemeCode: "$schemeCode",
              investedValue: "$investedValue",
              currentValue: "$currentValue",
            },
          },
        },
      },
      {
        $addFields: {
          profitLoss: { $subtract: ["$currentValue", "$totalInvestment"] },
          profitLossPercent: {
            $cond: [
              { $eq: ["$totalInvestment", 0] },
              0,
              {
                $multiply: [
                  {
                    $divide: [
                      { $subtract: ["$currentValue", "$totalInvestment"] },
                      "$totalInvestment",
                    ],
                  },
                  100,
                ],
              },
            ],
          },
          asOn: new Date(),
        },
      },
    ];

    const result = await Portfolio.aggregate(pipeline);

    if (!result.length) {
      return res.json({
        totalInvestment: 0,
        currentValue: 0,
        profitLoss: 0,
        profitLossPercent: 0,
        asOn: new Date(),
        holdings: [],
      });
    }

    res.json(result[0]);
  } catch (error) {
    errorHandler(error, res);
  }
};

export const removePortfolio = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { schemeCode } = req.params;

    const NumberSchemeCode = Number(schemeCode);
    if (isNaN(NumberSchemeCode))
      return res
        .status(HttpStatusCode.BAD_REQUEST)
        .json({ success: false, message: "incorrect scheme code" });

    const deleted = await Portfolio.findOneAndDelete({
      userId: req.user.id,
      schemeCode: NumberSchemeCode,
    });

    if (!deleted)
      return res
        .status(HttpStatusCode.NOT_FOUND)
        .json({ success: false, message: "portfolio entry not found" });

    return res.json({ success: true, message: "removed successfully" });
  } catch (error) {
    errorHandler(error, res);
  }
};

export const getPortfolioHistory = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate } = req.query;

    const end = endDate ? dayjs(endDate as string) : dayjs();
    const start = startDate
      ? dayjs(startDate as string)
      : end.subtract(30, "day");

    //---------- portfolio
    const portfolio = await Portfolio.find({ userId });
    if (!portfolio.length) {
      return res.json({ success: true, data: [] });
    }

    //------------ map portfolio for quick lookup
    const portfolioMap = Object.fromEntries(
      portfolio.map((p) => [p.schemeCode, p])
    );

    //-------- scheme codes
    const schemeCodes = Object.keys(portfolioMap);

    //------- NAV data
    const navData = await FundNavHistory.find({
      schemeCode: { $in: schemeCodes },
      date: {
        $gte: start.format("DD-MM-YYYY"),
        $lte: end.format("DD-MM-YYYY"),
      },
    });

    //---------- build history
    let historyMap: Record<
      string,
      { totalValue: number; investedValue: number }
    > = {};

    for (const record of navData) {
      const dateKey = dayjs(record.date).format("DD-MM-YYYY");
      if (!historyMap[dateKey]) {
        historyMap[dateKey] = { totalValue: 0, investedValue: 0 };
      }

      const holding = portfolioMap[record.schemeCode];
      if (holding) {
        historyMap[dateKey].totalValue += Number(holding.units) * record.nav;
        historyMap[dateKey].investedValue += Number(holding.units) * Number(holding.purchaseNav); 
      }
    }

    //--------- convert to array
    const historyArray = Object.entries(historyMap).map(
      ([date, { totalValue, investedValue }]) => ({
        date,
        totalValue,
        profitLoss: totalValue - investedValue,
      })
    );

    //---------- sort
    historyArray.sort(
      (a, b) =>
        dayjs(a.date, "DD-MM-YYYY").valueOf() -
        dayjs(b.date, "DD-MM-YYYY").valueOf()
    );

    return res.json({ success: true, data: historyArray });
  } catch (error) {
    errorHandler(error, res);
  }
};
