import Blog from "../models/Blog.js";

/**
 * @desc    Delete a single blog post by its ID
 * @route   DELETE /api/admin/blogs/:id
 * @access  Private/Admin
 */
export const deleteBlogById = async (req, res) => {
  const { id: blogId } = req.params;
  try {
    const blog = await Blog.findById(blogId);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found." });
    }

    // If the blog has an image, delete it from the server's file system
    if (blog.image && blog.image.url) {
      const imagePath = path.join(process.cwd(), blog.image.url);
      fs.unlink(imagePath, (err) => {
        if (err)
          console.error(`Failed to delete image for blog ${blogId}:`, err);
      });
    }

    // Delete the blog from the database
    await Blog.findByIdAndDelete(blogId);

    res.status(200).json({ message: "Blog post deleted successfully." });
  } catch (error) {
    console.error(`Error deleting blog ${blogId}:`, error);
    res.status(500).json({ message: "Server error while deleting blog post." });
  }
};
