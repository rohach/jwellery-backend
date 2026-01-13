import jwt from "jsonwebtoken";

/**
 * Generate JWT token for a specific user
 * @param {Object} user - MongoDB user document
 * @returns {string} JWT token
 */
export const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in your environment variables");
  }

  // The payload is dynamic: it uses this user's unique _id and role
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};
