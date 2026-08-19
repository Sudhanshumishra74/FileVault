 import * as authController from "./auth.controller.js";
import { Router } from "express";
import validate from "../../common/middleware/validate.js";
import { loginSchema, registerSchema } from "./auth.schema.js";
import { authenticateUser } from "./auth.middleware.js";


const router : Router = Router();

router.post("/register", validate(registerSchema), authController.registerUser);
router.post("/login", validate(loginSchema), authController.loginUser);
router.post("/logout", authController.logoutUser);
router.get("/me", authenticateUser, authController.getCurrentUser);

export { router as authRoutes };