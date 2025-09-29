import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ⚠️ In production, keep secrets in environment variables!
const JWT_SECRET =
  process.env.JWT_SECRET || "your-super-secret-key-that-is-long-and-random";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

/**
 * Hashes a password using bcrypt.
 * @param {string} password Plain text password
 * @returns {Promise<string>} Hashed password
 */
export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

/**
 * Compares a plain text password with a hashed password.
 * @param {string} enteredPassword User input
 * @param {string} hashedPassword Password stored in DB
 * @returns {Promise<boolean>} True if match
 */
export const comparePassword = async (enteredPassword, hashedPassword) => {
  return bcrypt.compare(enteredPassword, hashedPassword);
};

/**
 * Creates a JWT for authentication.
 * @param {object} payload Data to encode (e.g., user ID)
 * @returns {string} Signed JWT token
 */
export const createJWT = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};
