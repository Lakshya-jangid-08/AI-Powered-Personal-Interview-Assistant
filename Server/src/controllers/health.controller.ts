import { type NextFunction, type Request, type Response } from "express";
import { testGroq } from "../services/ai.service";
import mongoose from "mongoose";

export const healthCheck = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const dbState = mongoose.connection.readyState;
        const isDBConnected = dbState === 1 ? "connected" : "disconnected";

        res.status(200).json({
            success: true,
            message: "Server is running",
            database: isDBConnected,
        });
    } catch (error) {
        next(error);
    }
};

export const testAI = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await testGroq();

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    next(error);
  }
};