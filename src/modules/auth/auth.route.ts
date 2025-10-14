import { Router } from "express";
import { register, login } from "./auth.controller";

const router = Router();

router.post("/login", login)
router.post("/register", register)

export default router;
