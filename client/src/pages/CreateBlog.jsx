import React, { useState, useEffect } from "react";
import ReactQuillNew from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Eye, Upload } from "lucide-react";

const CreateEditPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  // State for all form fields
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    tags: "",
    metaDescription: "",
  });

  // Separate state for the cover image file and its preview URL
  const [coverImage, setCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  // Simulate fetching data in editing mode
  useEffect(() => {
    if (isEditing) {
      // In a real app, fetch data from API using the 'id'
      const sampleData = {
        title: "The Future of Artificial Intelligence in Web Development",
        category: "Technology",
        content: "<p>This is the existing content for editing mode...</p>",
        coverImage:
          "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg",
        tags: "AI, technology, web development",
        metaDescription:
          "A brief look into the future of AI in modern web development.",
      };
      setFormData({
        title: sampleData.title,
        category: sampleData.category,
        content: sampleData.content,
        tags: sampleData.tags,
        metaDescription: sampleData.metaDescription,
      });
      setImagePreview(sampleData.coverImage);
    }
  }, [id, isEditing]);

  // Handler for text-based inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handler for the React Quill editor
  const handleContentChange = (value) => {
    setFormData((prev) => ({ ...prev, content: value }));
  };

  // Handler for the image file input
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      setImagePreview(URL.createObjectURL(file)); // preview for new image
    }
  };

  // Utility: convert object + file into FormData
  const toFormData = (obj, fileFieldName, file) => {
    const formData = new FormData();
    if (file) formData.append(fileFieldName, file); // only append if file selected
    Object.entries(obj).forEach(([key, value]) => {
      formData.append(key, value);
    });
    return formData;
  };

  // Main submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = toFormData(formData, "coverImage", coverImage);

    try {
      const url = isEditing
        ? `http://localhost:8080/api/blog/update/${id}`
        : "http://localhost:8080/api/blog/create";

      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        credentials: "include",
        body: formDataToSend,
      });

      const result = await response.json();
      console.log("Server response:", result);

      if (!response.ok) {
        alert(`Error: ${result.message || "Something went wrong"}`);
      } else {
        alert(
          isEditing
            ? "Blog updated successfully!"
            : "Blog created successfully!"
        );
        navigate("/"); // redirect to homepage after success
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to submit blog. Please try again.");
    }
  };

  // Quill modules and formats
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline", "strike"],
      ["blockquote", "code-block"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ script: "sub" }, { script: "super" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ direction: "rtl" }],
      [{ color: [] }, { background: [] }],
      [{ font: [] }],
      [{ align: [] }],
      ["link", "image"],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "code-block",
    "list",
    "bullet",
    "script",
    "indent",
    "direction",
    "color",
    "background",
    "font",
    "align",
    "link",
    "image",
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? "Edit Blog Post" : "Create New Blog Post"}
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <button
            type="button"
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <Eye className="h-4 w-4" />
            <span>Preview</span>
          </button>
          <button
            type="submit"
            form="blog-form"
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Save className="h-4 w-4" />
            <span>{isEditing ? "Update" : "Publish"}</span>
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <form id="blog-form" className="space-y-8" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Blog Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter your blog title..."
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              required
            />
          </div>

          {/* Category and Cover Image Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                required
              >
                <option value="">Select a category</option>
                <option value="Technology">Technology</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Travel">Travel</option>
                <option value="Food">Food</option>
                <option value="Health">Health</option>
                <option value="Business">Business</option>
              </select>
            </div>

            {/* Cover Image */}
            <div>
              <label
                htmlFor="coverImage"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Cover Image
              </label>
              <div className="flex">
                <input
                  type="file"
                  id="coverImage"
                  name="coverImage"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label
                  htmlFor="coverImage"
                  className="flex items-center justify-center w-full px-4 py-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                >
                  <Upload className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-gray-600">
                    {coverImage ? "Change Image" : "Upload Cover Image"}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Cover Image Preview */}
          {imagePreview && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Preview
              </label>
              <div className="relative w-full h-48 rounded-lg overflow-hidden border">
                <img
                  src={imagePreview}
                  alt="Cover Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Content Editor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blog Content *
            </label>
            <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
              <ReactQuillNew
                theme="snow"
                value={formData.content}
                onChange={handleContentChange}
                modules={modules}
                formats={formats}
                placeholder="Start writing your amazing blog post..."
                style={{ height: "400px", marginBottom: "50px" }}
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label
              htmlFor="tags"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Tags (Optional)
            </label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Enter tags separated by commas..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            />
          </div>

          {/* SEO Section */}
          <div className="border-t pt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              SEO Settings
            </h3>
            <div>
              <label
                htmlFor="metaDescription"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Meta Description
              </label>
              <textarea
                id="metaDescription"
                name="metaDescription"
                rows={3}
                value={formData.metaDescription}
                onChange={handleChange}
                placeholder="Brief description for search engines..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                maxLength={160}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-6 border-t">
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Save as Draft
            </button>
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
              >
                <Save className="h-4 w-4" />
                <span>{isEditing ? "Update Post" : "Publish Post"}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditPage;
