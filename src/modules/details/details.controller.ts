import { AppError } from "../../config/appError.config";
import catchAsync from "../../config/catchAsync.config";
import { ScheduleDetails, UserDetails } from "../../dtos/details.dto";
import * as detailsService from "./details.service";
import { NextFunction, Request, Response } from "express";


export const userDetails = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const input: UserDetails = req.body;

    await detailsService.inputDetails(input);

    res.json({
      success: true,
      message: "Lecturer profile created successfully",
    });
  }
);

export const locations = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const response = await detailsService.displayAllLocations();
    res.json({
      success: true,
      data: response,
    });
  }
);


export const departments = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const response = await detailsService.displayAllDepartments();
  res.json({
    success: true,
    data: response
  });
});

export const displayAllLecturers = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const response = await detailsService.displayAllLecturers();
  res.json({
    success: true,
    data: response
  })
})

export const displayLecturer = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const { name } = req.body
  const response = await detailsService.displayLecturer(name);
  res.json({
    success: true,
    data: response
  })
})

export const createSchedule = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const input: ScheduleDetails = req.body

  if(!req.user) throw Error("Must be authenticated")
  input.userId = req.user.id

  const response = await detailsService.createSchedule(input)

  res.json({
    success: true,
    message: "Schedule created successfully",
    data: response
  })
})

export const deleteSchedule = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

  if(!req.user) throw Error("Must be authenticated")
  const userId = req.user.id
  const scheduleId = req.params.id;

  const response = await detailsService.deleteSchedule(userId, scheduleId)
  res.json({
    success: true,
    message: "Schedule deleted successfully",
    data: response
  })

})
