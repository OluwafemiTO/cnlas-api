import express from "express";
import authRouter from "./modules/auth/auth.route";
import { logger } from "./config/middleware.config";
import  detailsRouter  from "./modules/details/details.routes";

const app = express();
app.use(express.json());
app.use(logger);

app.use("/api/auth", authRouter);
app.use("/api/details", detailsRouter);

export default app;