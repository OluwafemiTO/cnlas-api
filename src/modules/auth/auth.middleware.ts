import prisma from "../../config/db.config";
import jwt from "jsonwebtoken";
import { JwtPayload, UserRole } from "../../dtos/auth.dto";
import { User } from "../../../prisma/generated/prisma";
import { Request, Response, NextFunction } from "express";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export class AuthMiddleware {
    /**
     * Authentication middleware - verifies JWT token and adds user to request
     */
    async protect(req: Request, res: Response, next: NextFunction) {
        try {
            // Get token from header
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({
                    success: false,
                    error: {
                        message: "Access token required",
                        statusCode: 401
                    }
                });
            }

            const token = authHeader.split(' ')[1]; // Remove 'Bearer ' prefix

            try {
                // Verify token
                const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

                // Optional: Fetch full user details from DB
                const user = await prisma.user.findUnique({
                    where: { id: decoded.userId }
                });
                
                if (!user) {
                    return res.status(404).json({
                        success: false,
                        error: {
                            message: "User not found",
                            statusCode: 404
                        }
                    });
                }
                
                // Add user to request object
                req.user = user;
                next();
            } catch (error) {
                return res.status(401).json({
                    success: false,
                    error: {
                        message: "Invalid or expired token",
                        statusCode: 401
                    }
                });
            }
        } catch (error: any) {
            const statusCode = error.statusCode || error.status || 500;
            
            res.status(statusCode).json({
                success: false,
                error: {
                    message: error.message || "An unexpected error occurred",
                    statusCode: statusCode
                }
            });
        }
    }

    /**
     * Authorization middleware - checks user roles
     */
    authorize(...roles: string[]) {
        return (req: Request, res: Response, next: NextFunction) => {
            try {
                if (!req.user) {
                    return res.status(401).json({
                        success: false,
                        error: {
                            message: "Authentication required",
                            statusCode: 401
                        }
                    });
                }

                if (!roles.includes(req.user.role)) {
                    return res.status(403).json({
                        success: false,
                        error: {
                            message: "Insufficient permissions",
                            statusCode: 403
                        }
                    });
                }

                next();
            } catch (error: any) {
                const statusCode = error.statusCode || error.status || 500;
                
                res.status(statusCode).json({
                    success: false,
                    error: {
                        message: error.message || "An unexpected error occurred",
                        statusCode: statusCode
                    }
                });
            }
        };
    }

    /**
     * Check if user is admin
     */
    requireAdmin = this.authorize(UserRole.ADMIN);

    /**
     * Check if user is lecturer
     */
    requireLecturer = this.authorize(UserRole.LECTURER);
}

// Export a single instance
const authMiddleware = new AuthMiddleware();
export const protect = authMiddleware.protect.bind(authMiddleware);
export const authorize = authMiddleware.authorize.bind(authMiddleware);
export const requireAdmin = authMiddleware.requireAdmin;
export const requireLecturer = authMiddleware.requireLecturer;

