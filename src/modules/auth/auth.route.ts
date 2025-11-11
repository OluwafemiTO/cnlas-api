import { Router } from "express";
import { AuthController } from "./auth.controller";
import { protect } from "./auth.middleware";
const router = Router();
const authController = new AuthController()

router.post("/login", authController.login)
router.post("/register", authController.register)
router.get('/role', protect, (req, res) => {
    res.json({
        success: true,
        data: {
            role: req.user?.role,
            name: req.user?.name,
            email: req.user?.email
        }
    })
})

export default router;
