import Blog from "../models/Blog.js";

/**
 * @desc    Create a new blog post
 * @route   POST /api/blogs
 * @access  Private (requires authentication)
 */
export const createBlog = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    // --- 1. Validation ---
    if (!title || !content || !category) {
      return res
        .status(400)
        .json({ message: "Please fill out all required fields." });
    }

    // --- 2. Prepare Blog Data ---
    const newBlogData = {
      title,
      content,
      category,
      author: req.user.id, // Attached by the 'protect' middleware
      tags: tags ? tags.split(",").map((tag) => tag.trim()) : [],
    };

    // --- 3. Handle File Upload ---
    if (req.file) {
      // Add the image path to our blog data
      // The path will look like 'uploads/coverImage-1678886400000.jpg'
      newBlogData.image = {
        url: `/${req.file.path.replace(/\\/g, "/")}`, // Format path for web access
      };
    }

    // --- 4. Save to Database ---
    const blog = await Blog.create(newBlogData);

    res.status(201).json(blog);
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(500).json({ message: "Server error while creating blog post." });
  }
};
