import { NextFunction, Request, Response } from "express";
import { AdminLocationDeletionInput, AdminLocationInput } from "../../dtos/admin.dto";
import { AdminService } from "./admin.service";

const adminService = new AdminService();

export class AdminController {
    async newLocation(req: Request, res: Response, next: NextFunction) {
        try {
            const data: AdminLocationInput = req.body;
            const response = await adminService.newLocation(data);
            res.status(201).json({
                success: true,
                message: "Location created successfully",
                data: response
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

    async newDepartment(req: Request, res: Response, next: NextFunction) {
        try {
            const { department } = req.body;
            const response = await adminService.newDepartment(department);
            res.status(201).json({
                success: true,
                message: "Department created successfully",
                data: response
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

    async deleteLocation(req: Request, res: Response, next: NextFunction) {
        try {
            const data: AdminLocationDeletionInput = req.body;
            const response = await adminService.deleteLocation(data);
            res.json({
                success: true,
                message: "Location deleted successfully",
                data: response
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

    async deleteDepartment(req: Request, res: Response, next: NextFunction) {
        try {
            const { department } = req.body;
            const response = await adminService.deleteDepartment(department);
            res.json({
                success: true,
                message: "Department deleted successfully",
                data: response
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
