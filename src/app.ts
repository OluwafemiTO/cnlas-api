import express from "express"
import authRouter from "./modules/auth/auth.route"
import adminRouter from "./modules/admin/admin.route"
import { requestLogger} from "./config/middleware.config"
import  detailsRouter  from "./modules/details/details.routes"
import { errorHandler, notFoundHandler } from "./config/errorHandler"

const app = express()
app.use(express.json())
app.use(requestLogger)



// API routes
app.use("/api/auth", authRouter)
app.use("/api/details", detailsRouter)
app.use("/api/admin", adminRouter)

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  })
})


// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CNLAS",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      admin: "/api/admin",
      details: "/api/details",
      health: "/health",
    },
  })
})

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app
