import User from "../../models/User.js";

// Find user by email
export const findUserByEmail = async (email) => {
  return User.findOne({ email });
};

// Find user by ID
export const findUserById = async (id) => {
  return User.findById(id);
};

// Create new user
export const createUser = async (email, password, name, role) => {
  const user = new User({ email, password, name, role });
  return user.save();
};

// Update user (for password reset etc.)
export const updateUser = async (id, updates) => {
  return User.findByIdAndUpdate(id, updates, { new: true });
};
