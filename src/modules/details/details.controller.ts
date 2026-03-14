import { ScheduleDetails, UserDetails } from "../../dtos/details.dto";
import { NextFunction, Request, Response } from "express";
import { DetailsService } from "./details.service";

const detailsService = new DetailsService()

export class DetailsController {  
  async userDetails(req: Request, res: Response, next: NextFunction) {
    try {
      const input: UserDetails = req.body;
      await detailsService.inputDetails(input);
      res.status(201).json({
        success: true,
        message: "Lecturer profile created successfully",
      });
    } catch (error: any) {
      // Extract status code from error if available, default to 500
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

  async locations(req: Request, res: Response, next: NextFunction) {
    try {
      const response = await detailsService.displayAllLocations();
      res.json({
        success: true,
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

  async lecturersAndLocations(req: Request, res: Response, next: NextFunction) {
    try {
      const response = await detailsService.displayAllLecturersAndLocations();
      res.json({
        success: true,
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

  async departments(req: Request, res: Response, next: NextFunction) {
    try {
      const response = await detailsService.displayAllDepartments();
      res.json({
        success: true,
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

  async displayAllLecturers(req: Request, res: Response, next: NextFunction) {
    try {
      const response = await detailsService.displayAllLecturers();
      res.json({
        success: true,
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

  async displayLecturer(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      const response = await detailsService.displayLecturer(name);
      res.json({
        success: true,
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

  async createSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      const input: ScheduleDetails = req.body;

      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: {
            message: "Must be authenticated",
            statusCode: 401
          }
        });
      }

      input.id = req.user.id;
      const response = await detailsService.createSchedule(input);

      res.json({
        success: true,
        message: "Schedule created successfully",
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

  async deleteSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: {
            message: "Must be authenticated",
            statusCode: 401
          }
        });
      }

      const userId = req.user.id;
      const scheduleId = req.params.id;

      const response = await detailsService.deleteSchedule(userId, scheduleId);
      
      res.json({
        success: true,
        message: "Schedule deleted successfully",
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

  async displayBuilding(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      const response = await detailsService.displayBuilding(name);
      res.json({
        success: true,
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

  async createBuildingSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      const input: ScheduleDetails = req.body;

      const response = await detailsService.createBuildingSchedule(input);

      res.status(201).json({
        success: true,
        message: "Schedule created successfully",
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

  async deleteBuildingSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      const buildingId = req.params.buildingId
      const scheduleId = req.params.scheduleId;

      const response = await detailsService.deleteBuildingSchedule(buildingId, scheduleId);
      
      res.json({
        success: true,
        message: "Schedule deleted successfully",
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
