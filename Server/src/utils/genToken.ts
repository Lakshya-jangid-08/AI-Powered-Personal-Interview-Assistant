import jwt from "jsonwebtoken";

export const generateToken = (id: string): string => {
  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  return jwt.sign({ id }, JWT_SECRET, {
      expiresIn: "5h",
    });
};