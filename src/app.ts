import express from "express";
import authRouter from "./modules/auth/auth.route";
import  detailsRouter  from "./modules/details/details.routes";
import { AppError } from "./config/appError.config";
import catchAsync from "./config/catchAsync.config";
import { requestLogger} from "./config/middleware.config";

const app = express();
app.use(express.json());
app.use(requestLogger);

// API routes
app.use("/api/auth", authRouter);
app.use("/api/details", detailsRouter);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});


// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CNLAS",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      details: "/api/details",
      health: "/health",
    },
  });
});


// 404 handler for undefined routes
app.use(
  catchAsync(async (req, res, next) => {
    throw new AppError(`Can't find ${req.originalUrl} on this server`, 404);
  })
);

export default app;