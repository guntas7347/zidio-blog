import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Calendar,
  Edit,
  Trash2,
  Plus,
  Eye,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

const ProfilePage = () => {
  // State for user data, their blogs, loading, and errors
  const [userData, setUserData] = useState(null);
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch user profile and user blogs concurrently
        const [profileRes, blogsRes] = await Promise.all([
          fetch("http://localhost:8080/api/auth/ping", {
            credentials: "include",
          }),
          fetch("http://localhost:8080/api/blog/myblogs", {
            credentials: "include",
          }),
        ]);

        if (!profileRes.ok || !blogsRes.ok) {
          throw new Error("Failed to fetch profile data. Please log in again.");
        }

        const profileData = await profileRes.json();
        const blogsData = await blogsRes.json();

        setUserData(profileData);
        setUserBlogs(blogsData);
      } catch (err) {
        setError(err.message);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  // --- Calculated Stats ---
  const totalViews = userBlogs.reduce(
    (acc, blog) => acc + (blog.views || 0),
    0
  );
  const totalLikes = userBlogs.reduce(
    (acc, blog) => acc + (blog.likes?.length || 0),
    0
  );

  // --- Loading State ---
  if (loading) {
    return <div className="text-center py-20">Loading profile...</div>;
  }

  // --- Error State ---
  if (error) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <p className="mt-4 text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      {userData && (
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {userData.name}
                </h1>
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>{userData.email}</span>
                  </div>
                  {/* Join date would need to be stored in your user model */}
                  {/* <div className="flex items-center space-x-1"><Calendar className="h-4 w-4" /><span>Joined ...</span></div> */}
                </div>
              </div>
            </div>
            <div className="mt-4 sm:mt-0">
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                <Edit className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {userBlogs.length}
              </div>
              <div className="text-sm text-gray-600">Total Posts</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-emerald-600 mb-1">
                {totalViews.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Views</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-600 mb-1">
                {totalLikes.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Likes</div>
            </div>
          </div>
        </div>
      )}

      {/* My Blogs Section */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">My Blog Posts</h2>
          <Link
            to="/create"
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>New Post</span>
          </Link>
        </div>

        <div className="space-y-6">
          {userBlogs.length > 0 ? (
            userBlogs.map((blog) => (
              <div
                key={blog._id}
                className="border rounded-lg p-6 hover:shadow-md"
              >
                <div className="flex flex-col lg:flex-row items-start lg:space-x-6">
                  <div className="w-full lg:w-40 h-32 lg:h-24 flex-shrink-0">
                    <img
                      src={
                        blog.image?.url ||
                        `https://placehold.co/400x300/e2e8f0/667eea?text=${blog.category}`
                      }
                      alt={blog.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1 min-w-0 mt-4 lg:mt-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                      {blog.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Published
                      </span>
                      <span>{blog.category}</span>
                      <span>
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{blog.views || 0} views</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-4 w-4" />
                        <span>{blog.likes?.length || 0} likes</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 self-start lg:self-center mt-4 lg:mt-0">
                    <Link
                      to={`/blog/${blog._id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/edit/${blog._id}`}
                      className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Edit className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No blog posts yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start sharing your thoughts with the world!
              </p>
              <Link
                to="/create"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                <span>Create Your First Post</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
