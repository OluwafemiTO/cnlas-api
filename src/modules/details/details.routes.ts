import { Router } from "express";
import { userDetails } from "./details.controller";
import { authorize, protect } from "../auth/auth.middleware";

const router = Router();

router.post("/user-details", protect, authorize("LECTURER"), userDetails);

export default router;