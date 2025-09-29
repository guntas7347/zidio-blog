import Blog from "../models/Blog.js";

/**
 * @desc    Fetch all blogs created by the logged-in user
 * @route   GET /api/blogs/myblogs
 * @access  Private
 */
export const getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json(blogs);
  } catch (error) {
    console.error("Error fetching user's blogs:", error);
    res.status(500).json({ message: "Server error while fetching blogs." });
  }
};
