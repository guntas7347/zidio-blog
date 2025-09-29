import Blog from "../models/Blog.js";
import User from "../models/User.js";

/**
 * @desc    Delete a user and all their associated content by ID
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 */
export const deleteUserById = async (req, res) => {
  const { id: userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Find all blogs by this user to delete their images
    const userBlogs = await Blog.find({ author: userId });
    for (const blog of userBlogs) {
      if (blog.image && blog.image.url) {
        const imagePath = path.join(process.cwd(), blog.image.url);
        // fs.unlink is async, but we don't need to wait for it.
        // If it fails, we'll log it but proceed with DB cleanup.
        fs.unlink(imagePath, (err) => {
          if (err) console.error(`Failed to delete image: ${imagePath}`, err);
        });
      }
    }

    // 1. Delete all blogs authored by the user
    await Blog.deleteMany({ author: userId });

    // 2. Remove this user's likes from any blog
    await Blog.updateMany({}, { $pull: { likes: userId } });

    // 3. Remove this user's comments from any blog
    await Blog.updateMany({}, { $pull: { comments: { user: userId } } });

    // 4. Finally, delete the user themselves
    await User.findByIdAndDelete(userId);

    res.status(200).json({
      message: "User and all associated content deleted successfully.",
    });
  } catch (error) {
    console.error(`Error deleting user ${userId}:`, error);
    res.status(500).json({ message: "Server error while deleting user." });
  }
};
