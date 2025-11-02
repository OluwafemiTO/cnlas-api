import { Router } from "express";
import { DetailsController } from "./details.controller";
import { protect, requireLecturer } from "../auth/auth.middleware";

const router = Router();

const detailsController = new DetailsController()   

router.get("/locations", detailsController.locations)
router.get("/departments", detailsController.departments)
router.get("/lecturers", detailsController.displayAllLecturers)
router.get("/lecturer",protect, detailsController.displayLecturer)
router.post("/user-details", protect, requireLecturer, detailsController.userDetails)
router.post("/lecturer-schedule", protect, requireLecturer, detailsController.createSchedule)
router.delete("/delete-schedule/:id", protect, requireLecturer, detailsController.deleteSchedule)


export default router;