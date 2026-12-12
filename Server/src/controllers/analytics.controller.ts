import { NextFunction, Request, Response } from "express";
import { getDashboardAnalyticsService } from "../services/analytics.service";
import { AppError } from "../utils/appError";

export const getDashboardAnalytics = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const analytics = await getDashboardAnalyticsService(userId);
        
        res.status(200).json({
            success:true,
            data:analytics
        });
    } catch (error) {
        next(error);
    }
}