import { Router } from "express";
import { deleteDepartment, deleteLocation, newDepartment, newLocation } from "./admin.controller";
import { protect, requireAdmin } from "../auth/auth.middleware";

const router = Router();

router.post("/locations", protect, requireAdmin, newLocation)
router.post("/departments", protect, requireAdmin, newDepartment)
router.delete("/locations", protect, requireAdmin, deleteLocation)
router.delete("/departments", protect, requireAdmin, deleteDepartment)


export default router;
