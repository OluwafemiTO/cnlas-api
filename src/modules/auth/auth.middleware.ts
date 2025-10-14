import prisma from "../../config/db.config"
import jwt from "jsonwebtoken"
import { JwtPayload, UserRole } from "../../dtos/auth.dto"
import { User } from "@prisma/client"
import { Request, Response, NextFunction } from "express"
import { AppError } from "../../config/appError.config"
import catchAsync from "../../config/catchAsync.config"


declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

/**
 * Authentication middleware - verifies JWT token and adds user to request
 */
export const protect = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    // Get token from header
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AppError("Access token required", 401))
    }

    const token = authHeader.split(' ')[1] // Remove 'Bearer ' prefix

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload

        // Optional: Fetch full user details from DB
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId }
        })
        if (!user) {
            return next(new AppError("User not found", 404))
        }
        // Add user to request object
        req.user = user
        next()
    } catch (error) {
        return next(new AppError("Invalid or expired token", 401));
    }
})

/**
 * Authorization middleware - checks user roles
 */
export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401))
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError("Insufficient permissions", 403))
    }

    next()
    }
}


/**
 * Check if user is admin
 */
export const requireAdmin = authorize(UserRole.ADMIN)

/**
 * Check if user is lecturer
 */
export const requireLecturer = authorize(UserRole.LECTURER)