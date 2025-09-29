import express from "express";
import authRouter from "./auth/authRoutes.js";
import { protect } from "./auth/authMiddleware.js";
import Blogrouter from "./blogRoutes.js";
import Adminrouter from "./adminRoutes.js";
import { getAllBlogs } from "../middleware/getAllBlogs.js";

const router = express.Router();

router.use("/auth", authRouter);
router.get("/all-blogs", getAllBlogs);
router.use(protect);
router.use("/blog", Blogrouter);
router.use("/admin", Adminrouter);

export default router;
