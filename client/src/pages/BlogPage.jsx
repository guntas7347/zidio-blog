import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Heart,
  User,
  Calendar,
  ArrowLeft,
  MessageCircle,
  Send,
  AlertCircle,
} from "lucide-react";

const BlogDetailPage = () => {
  const { id } = useParams(); // Get the blog ID from the URL

  // State for the blog post, loading status, and errors
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch the specific blog post when the component mounts or the ID changes
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:8080/api/blog/one/${id}`,
          { credentials: "include" }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Blog post not found.");
        }

        const data = await response.json();
        setBlog(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]); // Re-run the effect if the blog ID changes

  // --- Render Loading State ---
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-gray-700">
          Loading blog post...
        </div>
      </div>
    );
  }

  // --- Render Error State ---
  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-lg mx-auto flex items-center justify-center">
          <AlertCircle className="h-5 w-5 mr-3" />
          <span>Error: {error}</span>
        </div>
        <Link
          to="/"
          className="inline-block mt-6 text-blue-600 hover:underline"
        >
          &larr; Go back home
        </Link>
      </div>
    );
  }

  // --- Render Blog Content ---
  if (!blog) return null; // Should not happen if loading/error states are handled

  const placeholderImage = `https://placehold.co/1200x600/e2e8f0/4a5568?text=${encodeURIComponent(
    blog.category
  )}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Blogs</span>
      </Link>

      {/* Blog Post */}
      <article className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="relative">
          <img
            src={blog.image?.url || placeholderImage}
            alt={blog.title}
            className="w-full h-64 md:h-80 object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = placeholderImage;
            }}
          />
          <div className="absolute top-6 left-6">
            <span className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-full">
              {blog.category}
            </span>
          </div>
        </div>

        <div className="p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {blog.title}
          </h1>

          {/* Metadata */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-6 border-b">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="flex items-center space-x-2 text-gray-600">
                <User className="h-5 w-5" />
                <span className="font-medium">
                  {blog.author?.name || "Anonymous"}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="h-5 w-5" />
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100">
              <Heart className="h-5 w-5" />
              <span>{blog.likes?.length || 0}</span>
            </button>
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>
      </article>

      {/* Comments Section */}
      <div className="bg-white rounded-xl shadow-sm mt-8 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <MessageCircle className="h-6 w-6" />
          <span>Comments ({blog.comments?.length || 0})</span>
        </h2>

        {/* Comment Form */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Leave a Comment
          </h3>
          <div className="space-y-4">
            <textarea
              placeholder="Write your comment here..."
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500"
            />
            <div className="flex justify-end">
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                <Send className="h-4 w-4" />
                <span>Post Comment</span>
              </button>
            </div>
          </div>
        </div>

        {/* Comments List */}
        <div className="space-y-6">
          {blog.comments && blog.comments.length > 0 ? (
            blog.comments.map((comment) => (
              <div key={comment._id} className="border-b pb-6 last:border-b-0">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {comment.user?.name || "Anonymous"}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 ml-13">{comment.text}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">Be the first to leave a comment!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
