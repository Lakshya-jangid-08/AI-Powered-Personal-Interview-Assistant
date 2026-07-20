import { Router } from "express";
import {
  registerUser,
  loginUser,
  logOutUser,
  getUser,
  editUser,
} from "../controllers/user.controller";
import {
  loginLimiter,
  registerLimiter,
} from "../middlewares/rateLimit.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Authentication
router.post("/register", registerLimiter, registerUser);
router.post("/login", loginLimiter, loginUser);
router.post("/logout", authMiddleware, logOutUser);

// Current User
router.get("/me", authMiddleware, getUser);
router.put("/me", authMiddleware, editUser);

export default router;