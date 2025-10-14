import { NextFunction, Request, Response } from "express";
import catchAsync from "../../config/catchAsync.config";
import { AdminLocationDeletionInput, AdminLocationInput } from "../../dtos/admin.dto";
import * as adminServices from "./admin.service"

export const newLocation = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const data: AdminLocationInput = req.body
    const response = await adminServices.newLocation(data)
    res.status(201).json({
        success: true,
        message: "Location Created Successfully",
        data: response
    })
})

export const newDepartment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { department } = req.body
    const response = await adminServices.newDepartment(department)
    res.status(201).json({
        success: true,
        message: "Department Created Successfully",
        data: response
    })
})

export const deleteLocation = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const data: AdminLocationDeletionInput = req.body
    const response = await adminServices.deleteLocation(data)
    res.json({
        success: true,
        message: "Location deleted successfully",
        data: response
    })
})

export const deleteDepartment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { department } = req.body
    const response = await adminServices.deleteDepartment(department)
    res.json({
        success: true,
        message: "Department delete successfully",
        data: response
    })
})
