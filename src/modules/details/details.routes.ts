import { Router } from "express";
import { departments, locations, userDetails } from "./details.controller";
import { authorize, protect } from "../auth/auth.middleware";

const router = Router();

router.post("/user-details", protect, authorize("LECTURER"), userDetails);
router.get("/departments", departments)
router.get("/locations", locations)

export default router;