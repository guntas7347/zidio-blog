import Blog from "../models/Blog.js";

/**
 * @desc    Fetch all blog posts
 * @route   GET /api/blogs
 * @access  Public
 */
export const getAllBlogs = async (req, res) => {
  try {
    // Find all blogs, populate the 'author' field with just the 'name',
    // and sort by the most recently created.
    const blogs = await Blog.find({})
      .populate("author", "name") // Only fetch the author's name
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({ message: "Server error while fetching blogs." });
  }
};
