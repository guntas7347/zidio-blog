import express from "express";
import {
  register,
  login,
  forgotPassword,
  verifyResetToken,
  resetPassword,
  protect,
  getUserProfile,
  logout,
} from "./authMiddleware.js";

const authRouter = express.Router();

// Authentication routes
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.get("/logout", logout);
authRouter.post("/forgotpassword", forgotPassword);
authRouter.get("/verify-reset-token/:resetToken", verifyResetToken);
authRouter.post("/resetpassword/:resetToken", resetPassword);
authRouter.get("/ping", protect, getUserProfile);

export default authRouter;
