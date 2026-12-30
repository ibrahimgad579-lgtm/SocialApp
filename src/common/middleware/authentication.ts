import type { NextFunction, Request, Response } from 'express'
import { AppError } from '../../common/utils/globalErrorHandling'
import jwt, { type JwtPayload } from "jsonwebtoken";
import userRepo from '../../DB/repositories/user.repositories';
import userRepositories from '../../DB/repositories/user.repositories';
import { SECRET_KEY } from '../../config/config.service';

export const decode_and_fetch_user = async ( authorization: string) => {
    const [prefix, token] = authorization?.split(" ");

    if (!token) {
        throw new AppError("Token not exist");
    }

    switch (prefix) {
        case "Basic": {
            const data = Buffer.from(token, "base64").toString();
            const [email, password] = data.split(":");
            
            const userExist = await userRepo.findOne({
                filter: {
                    email
                } as any
            });

            if (!userExist) {
                throw new AppError("User not found");
            }
          
            return {data: userExist, decoded:undefined };
            break;
        }

        case "Bearer": {
            const decoded = jwt.verify(token, SECRET_KEY) as JwtPayload;

            if (!decoded) {
                throw new AppError("Invalid payload");
            }

            const user = await userRepo.findOne({
                filter: {
                    _id: decoded.id
                }
            });

            if (!user) {
                throw new AppError("User not found");
            }

            return {data: user, decoded };
            break;
            
        }
        default:
            break;
    }
};















/* export const authentication =   async(req:Request, res:Response, next :NextFunction) => {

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
} */
 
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
            const decoded = jwt.verify(token, SECRET_KEY) as JwtPayload;

            if (!decoded) {
                throw new AppError("Invalid payload");
            }

            const user = await userRepo.findOne({
                filter: {
                    _id: decoded.id
                }
            });

            if (!user) {
                throw new AppError("User not found");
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



export const authentication_gql = async (authorization: string) => {
    if (!authorization) {
        throw new AppError("authorization not exist");
    }

    const [prefix, token] = authorization.split(" ");

    if (!token) {
        throw new AppError("token not exist");
    }

    switch (prefix) {
        case "Bearer": {
            const decoded = jwt.verify(token, SECRET_KEY) as JwtPayload;

            if (!decoded) {
                throw new AppError("Invalid payload");
            }

            const user = await userRepo.findOne({
                filter: {
                    _id: decoded.id
                }
            });

            if (!user) {
                throw new AppError("User not found");
            }

            return { user, decoded };
        }

        case "Basic": {
            const data = Buffer.from(token, "base64").toString();

            const [email, password] = data.split(":");

            const userExist = await userRepo.findOne({
                filter: {
                    email
                } as any
            });

            if (!userExist) {
                throw new AppError("User not found");
            }

            // req.user = userExist
            // next()

            break;
        }

        default: {
            throw new AppError("Invalid authorization type");
        }
    }
};

