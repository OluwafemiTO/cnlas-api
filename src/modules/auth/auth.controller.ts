import catchAsync from "../../config/catchAsync.config";
import { LoginInput, RegisterInput } from "../../dtos/auth.dto";
import { loginUser, registerUser } from "./auth.service";
import { NextFunction, Request, Response } from "express";

export const register = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const input: RegisterInput = req.body;
    const response = await registerUser(input);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: response,
    });
  }
);

export const login = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const input: LoginInput = req.body;
    const response = await loginUser(input);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: response,
    });
  }
);

