import jwt from "jsonwebtoken";
import { hashPassword, comparePassword, createJWT } from "./authUtils.js";

import {
  findUserByEmail,
  createUser,
  updateUser,
  findUserById,
} from "./authDB.js";
import User from "../../models/User.js";

const JWT_SECRET =
  process.env.JWT_SECRET || "your-super-secret-key-that-is-long-and-random";

/**
 * Middleware to protect routes with JWT authentication
 */

export const protect = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await findUserById(decoded.id);
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Register user
export const register = async (req, res) => {
  const { email, password, name, role } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const existingUser = await findUserByEmail(email);
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await hashPassword(password);
    await createUser(email, hashedPassword, name, role);

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error during registration" });
  }
};

// Login user
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = createJWT({ id: user._id });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 3600000,
    });

    return res
      .status(200)
      .json({ message: "Logged in successfully", role: user.role });
  } catch (err) {
    res.status(500).json({ message: "Server error during login" });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie("token", null, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
    });

    return res.status(200).json({ message: "Logged out in successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error during log out" });
  }
};

// Forgot password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(200).json({
        message: "If user exists, a password reset link has been sent.",
      });
    }

    const resetToken = "somerandomresettoken123"; // replace later with crypto
    const resetExpires = Date.now() + 3600000;

    await updateUser(user._id, {
      resetPasswordToken: resetToken,
      resetPasswordExpires: resetExpires,
    });

    console.log(
      `Password reset link: http://localhost:3000/api/auth/resetpassword/${resetToken}`
    );

    res.status(200).json({
      message: "If user exists, a password reset link has been sent.",
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during password reset" });
  }
};

// Verify reset token
export const verifyResetToken = async (req, res) => {
  const { resetToken } = req.params;

  try {
    const user = await User.findOne({
      resetPasswordToken: resetToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    res.status(200).json({ message: "Token is valid" });
  } catch (err) {
    res.status(500).json({ message: "Server error during token verification" });
  }
};

// Reset password
export const resetPassword = async (req, res) => {
  const { resetToken } = req.params;
  const { password } = req.body;

  if (!password)
    return res.status(400).json({ message: "Password is required" });

  try {
    const user = await User.findOne({
      resetPasswordToken: resetToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    const hashedPassword = await hashPassword(password);

    await updateUser(user._id, {
      password: hashedPassword,
      resetPasswordToken: undefined,
      resetPasswordExpires: undefined,
    });

    res.status(200).json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error during password reset" });
  }
};

/**
 * @desc    Get current user's profile
 * @route   GET /api/auth/ping
 * @access  Private
 */
export const getUserProfile = async (req, res) => {
  try {
    // The 'protect' middleware has already verified the token
    // and attached the user object to the request (req.user).
    const user = await User.findById(req.user._id).select("-password"); // Exclude password from the result

    if (user) {
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        // You can add any other user fields you want to send back here
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
