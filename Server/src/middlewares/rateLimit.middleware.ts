import rateLimit from "express-rate-limit";
import { AppError } from "../utils/appError";

const createLimiter = ( windowMs: number, max: number, message: string) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, _res, next) => {
      next(new AppError(429, message, "RATE_LIMIT_EXCEEDED"));
    },
  });

// loginLimiter - Limits login attempts to 5 per 15 minutes
export const loginLimiter = createLimiter( 15 * 60 * 1000, 5,
  "Too many login attempts. Please try again after 15 minutes."
);

// registerLimiter - Limits registration attempts to 5 per 15 minutes
export const registerLimiter = createLimiter( 15 * 60 * 1000, 5,
  "Too many registration attempts. Please try again later."
);

// interviewLimiter - Limits interview requests to 10 per 15 minutes
export const interviewLimiter = createLimiter( 15 * 60 * 1000, 10,
  "Too many interview requests. Please slow down."
);

// aiLimiter - Limits AI requests to 20 per hour
export const aiLimiter = createLimiter( 60 * 60 * 1000, 20,
  "AI request limit exceeded. Please try again in an hour."
);

// apiLimiter - Limits API requests to 200 per hour
export const apiLimiter = createLimiter( 60 * 60 * 1000, 200,
  "API request limit exceeded. Please try again in an hour."
);