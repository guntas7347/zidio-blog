import { Link } from "react-router-dom";
import { User, Calendar, Tag } from "lucide-react";

const BlogCard = ({ id, title, author, date, category, image, content }) => {
  // Function to create a short snippet from the blog content by stripping HTML tags
  const createSnippet = (htmlContent) => {
    if (!htmlContent) return "";
    const text = htmlContent.replace(/<[^>]+>/g, ""); // Strip HTML
    return text.length > 100 ? text.substring(0, 100) + "..." : text;
  };

  const snippet = createSnippet(content);
  // A placeholder image that uses the category name as text
  const placeholderImage = `https://placehold.co/600x400/e2e8f0/4a5568?text=${encodeURIComponent(
    category
  )}`;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <Link to={`/blog/${id}`} className="block">
        <div className="h-48 w-full overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            src={image || placeholderImage}
            alt={title}
            // Fallback to placeholder if the provided image URL fails to load
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = placeholderImage;
            }}
          />
        </div>
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <p className="inline-flex items-center text-xs font-semibold tracking-wider uppercase text-blue-600">
            <Tag className="h-4 w-4 mr-1.5" />
            {category}
          </p>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          <Link
            to={`/blog/${id}`}
            className="hover:text-blue-700 transition-colors"
          >
            {title}
          </Link>
        </h3>
        <p className="text-gray-600 text-sm flex-grow">{snippet}</p>
        <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1.5" />
            <span>{author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1.5" />
            <span>{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
