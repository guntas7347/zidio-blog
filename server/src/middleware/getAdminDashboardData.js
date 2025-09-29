import User from "../models/User.js";
import Blog from "../models/Blog.js";

/**
 * @desc    Get all data for the admin dashboard in a single call
 * @route   GET /api/admin
 * @access  Private/Admin
 */
export const getAdminDashboardData = async (req, res) => {
  try {
    // Run all database queries in parallel for maximum efficiency
    const [userCount, blogCount, blogs, users, blogStats] = await Promise.all([
      User.countDocuments({}),
      Blog.countDocuments({}),
      Blog.find({}).populate("author", "name").sort({ createdAt: -1 }),
      User.find({}).select("-password").sort({ createdAt: -1 }),
      Blog.aggregate([
        {
          $group: {
            _id: null, // Group all documents into one
            totalLikes: { $sum: { $size: "$likes" } },
            // Note: Add a 'totalViews' field here if you implement view tracking
          },
        },
      ]),
    ]);

    // The aggregation pipeline returns an array; extract the first element or provide defaults
    const stats = blogStats[0] || { totalLikes: 0 };

    // As the schema does not have a 'views' field, we'll use likes as a proxy for now.
    const totalViews = stats.totalLikes;

    // Send a single, comprehensive JSON response
    res.status(200).json({
      stats: {
        totalUsers: userCount,
        totalPosts: blogCount,
        totalViews: totalViews,
        totalLikes: stats.totalLikes,
      },
      users,
      blogs,
    });
  } catch (error) {
    console.error("Error fetching admin dashboard data:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching admin data." });
  }
};
