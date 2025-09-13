import express from "express";
import { errorHandler } from "./utils/handleError";
import authRoute from "./routes/auth";
import portfolioRoute from "./routes/portfolioRoute";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoute);
app.use("/api/portfolio", portfolioRoute);

app.use(errorHandler);

export default app;
