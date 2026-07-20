import { Request, Response } from "express";    
import { getDashboardAnalyticsService } from "../services/analytics.service";

export const getDashboardAnalytics = async(req: Request, res: Response) => {
    try {
        const userId = req.user.id;
        const analytics = await getDashboardAnalyticsService(userId);
        
        res.status(200).json({
            success:true,
            data:analytics
        });
    } catch (error) {
        console.error("Error fetching dashboard analytics:", error);
        res.status(500).json({
            success:false,
            message:"Failed to fetch dashboard analytics"
        });
    }
}