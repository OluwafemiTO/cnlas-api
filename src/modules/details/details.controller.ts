import { AppError } from "../../config/appError.config";
import catchAsync from "../../config/catchAsync.config";
import { UserDetails } from "../../dtos/details.dto";
import { displayAllDepartments, displayAllLocations, inputDetails } from "./details.service";
import { NextFunction, Request, Response } from "express";


export const userDetails = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const input: UserDetails = req.body;

    if (!req.user || !req.user.role) {
      return next(new AppError("User information is missing.", 400));
    }

    input.role = req.user.role;

    await inputDetails(input);

    res.status(200).json({
      success: true,
      message: "Lecturer profile created successfully",
    });
  }
);

export const locations = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const response = await displayAllLocations();
    res.status(200).json({
      success: true,
      data: response,
    });
  }
);


export const departments = catchAsync(async (req: Request, res: Response) => {
  const response = await displayAllDepartments();
  res.status(200).json({
    success: true,
    data: response
});
});
