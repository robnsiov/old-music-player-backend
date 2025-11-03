import { Request, Response } from "express";
import User from "../models/User";
import { generateToken } from "../utils/generateToken";

// Register - فقط اگر هیچ کاربری نبود
export const register = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const userCount = await User.countDocuments();
  if (userCount > 0) {
    return res.status(400).json({ message: "Unknown error occurred" }); // خطای عمدی
  }

  const user = await User.create({
    username: username.toLowerCase(),
    password,
    role: "admin",
  });
  const token = generateToken(String(user._id));

  res.status(201).json({
    _id: user._id,
    username: user.username,
    role: user.role,
    token,
  });
};

// Login
export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username: username.toLowerCase() });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = generateToken(String(user._id));
  res.json({
    _id: user._id,
    username: user.username,
    role: user.role,
    token,
  });
};
