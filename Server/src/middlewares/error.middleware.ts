import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";

export const errorMiddleware = (
    err : Error,
    req : Request,
    res : Response,
    next : NextFunction
) => {
    console.log(err);

    if(err instanceof AppError) {
        return res.status(err.statusCode).json({
            success : false,
            message : err.message,
            code : err.code
        })
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error",
        code: "INTERNAL_SERVER_ERROR"
    });
}