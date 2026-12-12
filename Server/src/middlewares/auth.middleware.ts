import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";
import { updateUserStreak } from "../utils/updateStreak";
import { AppError } from "../utils/appError";

interface JwtPayload {
  id: string;
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      throw new AppError(401, "Unauthorized. Please login.", "UNAUTHORIZED");
    }

    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      throw new AppError(500, "JWT_SECRET is missing", "JWT_SECRET_MISSING");
    }

    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    } catch {
      throw new AppError(401, "Invalid or expired token", "INVALID_OR_EXPIRED_TOKEN");
    }

    req.user = {
      id: decoded.id,
    };
    await updateUserStreak(decoded.id); // Update the user's streak on each request
    next();
  } catch (error) {
    next(error);
  }
};