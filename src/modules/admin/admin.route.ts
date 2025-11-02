import { Router } from "express";
import { AdminController } from "./admin.controller";
import { protect, requireAdmin } from "../auth/auth.middleware";

const router = Router();

const adminController = new AdminController();

router.post('/location', protect, requireAdmin, adminController.newLocation);
router.post('/department', protect, requireAdmin, adminController.newDepartment);
router.delete('/location', protect, requireAdmin, adminController.deleteLocation);
router.delete('/department', protect, requireAdmin, adminController.deleteDepartment);


export default router;
