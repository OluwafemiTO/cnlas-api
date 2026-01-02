import { Router } from "express";
import { DetailsController } from "./details.controller";
import { protect, requireAdmin, requireLecturer } from "../auth/auth.middleware";

const router = Router();

const detailsController = new DetailsController()   

router.get("/locations", detailsController.locations)
router.get("/departments", detailsController.departments)
router.get("/lecturers", detailsController.displayAllLecturers)
router.get("/lecturers-and-locations", detailsController.lecturersAndLocations)
router.post("/lecturer", protect, detailsController.displayLecturer)
router.post("/building", protect, detailsController.displayBuilding)
router.post("/user-details", protect, requireLecturer, detailsController.userDetails)
router.post("/lecturer-schedule", protect, requireLecturer, detailsController.createSchedule)
router.delete("/lecturer-schedule/:id", protect, requireLecturer, detailsController.deleteSchedule)
router.post("/building-schedule", protect, requireAdmin, detailsController.createBuildingSchedule)
router.delete("/building-schedule/:buildingId/:scheduleId", protect, requireAdmin, detailsController.deleteBuildingSchedule)


export default router;