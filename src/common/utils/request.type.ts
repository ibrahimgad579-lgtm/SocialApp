
export interface IRequest {
    user?:any,
    decoded?:any
}

/* 
declare global { 
    namespace Express{
        interface Request{
            user?:any,
            decoded?:any
        }
    }
} */

declare module "express-serve-static-core" {
    interface Request {
        user?:any,
        decoded?:any
    }
}