import type { NextFunction, Request, Response } from 'express'
import { AppError } from '../../common/utils/globalErrorHandling'
import jwt, { type JwtPayload } from "jsonwebtoken";
import userRepo from '../../DB/repositories/user.repositories';


export const authentication =   async(req:Request, res:Response, next :NextFunction) => {

    const { authorization } = req.headers
    if (!authorization) {
        throw new AppError ("token not exist " )
    }

    const decoded = jwt.verify(authorization, "ahmed123") as JwtPayload

    if (!decoded) {
        throw new AppError( "Invalid token" ,400)
    }

    const user = await userRepo.findOne({
        filter: {
            _id: decoded.id
        }
    })

    if (!user) {
        throw new AppError( "user not found" ,400)
    }
    
   
    req.user = user;
    req.decoded= decoded

    next()
}
/* 
export const authentication = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { authorization } = req.headers;

    console.log({ authorization });

    const [prefix, token] = authorization?.split(" ") as string[];

    if (!token) {
        throw new AppError("token not exist");
    }

    console.log({ token, prefix });

    switch (prefix) {
        case "Basic": {
            const data = Buffer.from(token, "base64").toString();

            const [email, password] = data.split(":");

            // find db === user
            // check password
            // req.user = user
            // next()

            break;
        }

        case "Bearer": {
            const decoded = jwt.verify(token, "ahmed@123") as JwtPayload;

            if (!decoded) {
                throw new AppError("Invalid payload", 400);
            }

            const user = await userRepo.findOne({
                filter: {
                    _id: decoded.id
                }
            });

            if (!user) {
                throw new AppError("User not found", 404);
            }

            req.user = user;
            req.decoded = decoded;
            next()
            break;
            
        }
        default:
            break;
    }
};
 */
