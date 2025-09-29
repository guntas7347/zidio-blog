import Blog from "../models/Blog.js";

/**
 * @desc    Fetch a single blog post by its ID
 * @route   GET /api/blogs/:id
 * @access  Public
 */
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate("author", "name") // Get the blog author's name
      .populate("comments.user", "name"); // Get the name of the user for each comment

    // If no blog is found with that ID, return a 404 error
    if (!blog) {
      return res.status(404).json({ message: "Blog not found." });
    }

    res.status(200).json(blog);
  } catch (error) {
    console.error(`Error fetching blog with id ${req.params.id}:`, error);
    res.status(500).json({ message: "Server error while fetching the blog." });
  }
};
