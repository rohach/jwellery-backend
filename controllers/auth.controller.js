import User from "../models/Users.js";
import { generateToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const user = await User.create({ name, email, password, phone });
    res.status(201).json({ token: generateToken(user) });
  } catch (err) {
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res
        .status(400)
        .json({ message: `User with this ${field} already exists` });
    }
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: "Invalid email or password" });
    res.json({ token: generateToken(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const getProfile = async (req, res) => {
  const { user } = req;
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  });
};

export const updateProfile = async (req, res) => {
  try {
    const { user } = req;
    const { name, email, phone, password } = req.body || {};

    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (password) user.password = password;

    await user.save();
    res.json({
      message: "Profile updated successfully",
      updatedAt: user.updatedAt,
    });
  } catch (err) {
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res
        .status(400)
        .json({ message: `Another user already has this ${field}` });
    }
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const deleteProfile = async (req, res) => {
  try {
    const { user } = req;
    user.isActive = false;
    await user.save();
    res.json({
      message: "User account deactivated successfully",
      updatedAt: user.updatedAt,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};
