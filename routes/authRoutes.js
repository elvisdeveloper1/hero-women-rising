import { Router } from "express";
import {
  forgotPassword,
  getMe,
  googleAuth,
  login,
  logout,
  register,
  resetPassword,
  updateProfile,
} from "../controllers/authController.js";
import requireAuth from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/google", googleAuth);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me", requireAuth, getMe);
router.patch("/profile", requireAuth, updateProfile);
router.post("/logout", logout);

export default router;
