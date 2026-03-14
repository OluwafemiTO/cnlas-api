import { LoginInput, RegisterInput } from "../../dtos/auth.dto";
import { AuthService } from "./auth.service";
import { NextFunction, Request, Response } from "express";

const authService = new AuthService();

export class AuthController {
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const input: RegisterInput = req.body;
            const response = await authService.registerUser(input);

            res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: response,
            });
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

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const input: LoginInput = req.body;
            const response = await authService.loginUser(input);

            res.json({
                success: true,
                message: "Login successful",
                data: response,
            });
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
}
