import bcrypt from "bcrypt";
import { type NextFunction, type Request, type Response } from "express";
import { UserModel } from "../models/user.model";
import { generateToken } from "../utils/genToken";
import { cookieOptions } from "../utils/cookieOptions";
import { getRedisClient } from "../config/redis";
import { AppError } from "../utils/appError";

export const getUser = async (req: Request, res: Response, next: NextFunction) => {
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
      throw new AppError(404, "User not found", "USER_NOT_FOUND");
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
    next(error);
  }
};

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  const { name, password} = req.body;
  const email = req.body.email?.toLowerCase().trim();
  try {
    if (!name || !email || !password) {
      throw new AppError(400, "All fields are required", "MISSING_REQUIRED_FIELDS");
    }

    // Check if the user already exists
    let user = await UserModel.findOne({ email });
    if (user) {
      throw new AppError(409, "User already exists", "USER_ALREADY_EXISTS");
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
    next(error);
  }
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {password} = req.body;
    const email = req.body.email?.toLowerCase().trim();
   
    if (!email || !password) {
      throw new AppError(400, "Email and password are required", "MISSING_CREDENTIALS");
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      throw new AppError(401, "Invalid email or password", "INVALID_CREDENTIALS");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new AppError(401, "Invalid email or password", "INVALID_CREDENTIALS");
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
    next(error);
  }
};

export const logOutUser = async (req: Request, res: Response) => {
  res.clearCookie("token", cookieOptions);

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const editUser = async (req: Request, res: Response, next: NextFunction) => {
  const { name, email, password} = req.body;
  try {
    
    const redis = getRedisClient();
    const cacheKey = `user:${req.user.id}`;

    let user = await UserModel.findById(req.user.id);
    if (!user) {
      throw new AppError(404, "User not found", "USER_NOT_FOUND");
    }
    let hashedPassword = user.password;
    if(password) {
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10", 10);
        hashedPassword = await bcrypt.hash(password, saltRounds);
    }

    if (email && email !== user.email) {
        const existing = await UserModel.findOne({ email });
        if (existing) {
            throw new AppError(409, "Email already exists", "EMAIL_ALREADY_EXISTS");
        }
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.password = hashedPassword || user.password;
    await user.save();
    await redis.del(cacheKey);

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
    next(error);
  }
};