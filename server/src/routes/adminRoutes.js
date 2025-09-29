import express from "express";
import { getAdminDashboardData } from "../middleware/getAdminDashboardData.js";
import { deleteBlogById } from "../middleware/deleteBlogById.js";
import { deleteUserById } from "../middleware/deleteUserById.js";

const Adminrouter = express.Router();

Adminrouter.get("/data", getAdminDashboardData);
Adminrouter.post("/delete-user/:id", deleteUserById);
Adminrouter.post("/delete-blog/:id", deleteBlogById);

export default Adminrouter;
