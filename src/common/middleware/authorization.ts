
import { type NextFunction, type Request, type Response } from "express";
import { AppError } from "../utils/globalErrorHandling";

export const authorization = (roles: string[] = []) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw new AppError("User not authenticated", 401);
        }

        if (!roles.includes(req.user.role)) {
            throw new AppError("Unauthorized", 401);
        }

        next();
    };
};
