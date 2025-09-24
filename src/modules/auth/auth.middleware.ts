import prisma from "../../config/db.config"
import jwt from "jsonwebtoken"
import { JwtPayload } from "../../dtos/auth.dto"
import { User } from "@prisma/client"
import { Request, Response, NextFunction } from "express"


declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No token provided' })
    }

    const token = authHeader.split(' ')[1]
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload

        // Optional: Fetch full user details from DB
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId }
        })
        if (!user) {
            return res.status(404).json({ error: 'User not found' })
        }

        req.user = user

        next()
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' })
    }
}

export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Forbidden' })
        }
        next()
    }
}