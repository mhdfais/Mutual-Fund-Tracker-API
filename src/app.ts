import express from "express";
import { errorHandler } from "./utils/handleError";


const app = express();



app.use(errorHandler)

export default app