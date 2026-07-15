import { type Request, type Response } from "express";
import { testGroq } from "../services/ai.service";
import mongoose from "mongoose";

export const healthCheck = async (req: Request, res: Response) => {
    try {
        const dbState = mongoose.connection.readyState;
        const isDBConnected = dbState === 1 ? "connected" : "disconnected";

        res.status(200).json({
            success: true,
            message: "Server is running",
            database: isDBConnected,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Health check failed",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};

export const testAI = async (req: Request, res: Response) => {
  try {
    const result = await testGroq();

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "AI Error",
    });
  }
};