import express from "express";
import { uploadFile } from "../services/multer.js";
import { createBlog } from "../middleware/createBlog.js";
import { getBlogById } from "../middleware/getBlogById.js";
import { getAllBlogs } from "../middleware/getAllBlogs.js";
import { getMyBlogs } from "../middleware/getMyBlogs.js";

const Blogrouter = express.Router();

// @route   POST /api/blogs
// @desc    Create a new blog
// @access  Private
Blogrouter.post("/create", uploadFile, createBlog);
Blogrouter.get("/all", getAllBlogs);
Blogrouter.get("/one/:id", getBlogById);
Blogrouter.get("/myblogs", getMyBlogs);

export default Blogrouter;
