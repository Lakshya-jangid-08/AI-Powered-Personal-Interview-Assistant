import bcrypt from "bcrypt";
import { type Request, type Response } from "express";
import { UserModel } from "../models/user.model";
import { generateToken } from "../utils/genToken";
import { cookieOptions } from "../utils/cookieOptions";
import { getRedisClient } from "../config/redis";

export const getUser = async (req: Request, res: Response) => {
  try {
    const redis = getRedisClient();
    const cacheKey = `user:${req.user.id}`;
    const cachedUser = await redis.get(cacheKey);
    if (cachedUser) {
      return res.status(200).json({
        success: true,
        message: "User fetched successfully (from cache)",
        data: {
          user: JSON.parse(cachedUser),
        },
      });
    }

    const user = await UserModel.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Cache the user data for 15 minutes
    await redis.setEx(cacheKey, 60 * 15, JSON.stringify(user));

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: {
        user,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const registerUser = async (req: Request, res: Response) => {
  const { name, password} = req.body;
  const email = req.body.email?.toLowerCase().trim();
  try {
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if the user already exists
    let user = await UserModel.findOne({ email });
    if (user) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash the password
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10", 10);
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create a new user
    user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = generateToken(user._id.toString());
    console.log("token : ", token);
    res.cookie("token", token, cookieOptions);
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });  
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const {password} = req.body;
    const email = req.body.email?.toLowerCase().trim();
   
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = generateToken(user._id.toString());
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    console.error("Error in user login:", error);
    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
  }
};

export const logOutUser = async (req: Request, res: Response) => {
  res.clearCookie("token", cookieOptions);

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const editUser = async (req: Request, res: Response) => {
  const { name, email, password} = req.body;
  try {
    
    const redis = getRedisClient();
    const cacheKey = `user:${req.user.id}`;
    await redis.del(cacheKey); // Invalidate the cache for this user

    let user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(400).json({ message: "User not Found" });
    }
    let hashedPassword = user.password;
    if(password) {
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10", 10);
        hashedPassword = await bcrypt.hash(password, saltRounds);
    }

    if (email && email !== user.email) {
        const existing = await UserModel.findOne({ email });
        if (existing) {
            return res.status(409).json({
              success: false,
              message: "Email already exists",
            });
        }
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.password = hashedPassword || user.password;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
  }
};