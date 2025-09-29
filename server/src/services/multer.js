import multer from "multer";
import path from "path";

// 1. Configure Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

// 2. Configure Multer with storage and file filter
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"), false);
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).single("coverImage"); // We expect a single file from a field named 'coverImage'

// 3. The main middleware function
export const uploadFile = (req, res, next) => {
  // Run the multer upload middleware
  upload(req, res, (err) => {
    if (err) {
      // Handle multer-specific errors
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ message: err.message });
      }
      // Handle other errors (like the file filter)
      return res.status(400).json({ message: err.message });
    }

    // --- If upload is successful ---
    // Check if a file was uploaded and attach its path to req.body
    if (req.file) {
      // Format path for web access (e.g., /uploads/coverImage-12345.jpg)
      req.body.path = `/${req.file.path.replace(/\\/g, "/")}`;
    }

    // Move to the next middleware (your createBlog controller)
    next();
  });
};
