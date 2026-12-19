import bcryptjs from "bcryptjs";
import { User } from "../model/index.js";
import { signToken } from "../utils/jwt.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeUser(user) {
  return {
    id: user.id,
    _id: user.id,
    fullname: user.fullname,
    email: user.email,
    role: user.role || "user",
  };
}

export const signup = async (req, res) => {
  try {
    const fullname =
      typeof req.body.fullname === "string" ? req.body.fullname.trim() : "";
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (!fullname || fullname.length < 2 || fullname.length > 100) {
      return res
        .status(400)
        .json({ message: "Full name must be between 2 and 100 characters" });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid email address" });
    }
    if (!password || password.length < 6 || password.length > 128) {
      return res
        .status(400)
        .json({ message: "Password must be between 6 and 128 characters" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    }

    const hashPassword = await bcryptjs.hash(password, 12);
    // Explicitly whitelist fields to prevent mass-assignment (role is always 'user')
    const createdUser = await User.create({
      fullname,
      email,
      password: hashPassword,
      role: "user",
    });

    const token = signToken({
      id: createdUser.id,
      role: createdUser.role,
    });

    return res.status(201).json({
      message: "Account created successfully",
      token,
      user: sanitizeUser(createdUser),
    });
  } catch (error) {
    if (error?.name === "SequelizeUniqueConstraintError") {
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    }
    console.error("Signup error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = signToken({
      id: user.id,
      role: user.role,
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getProfile = async (req, res) => {
  return res.status(200).json({ user: sanitizeUser(req.user) });
};
