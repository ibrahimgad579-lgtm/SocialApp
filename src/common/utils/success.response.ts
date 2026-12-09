import type { Response ,Request, NextFunction} from "express";

/* export const successResponse = ({ 
    res, 
    statusCode = 200 ,
     message = "done",
      data = undefined 
 }:{
    res:Response,
    statusCode?: number,
    message?:string,
    data?:any
})=>{
    return res.status(statusCode).json({message,data})
} */


export const successResponse =(fn:Function)=>{
    return async(req:Request, res:Response, next :NextFunction)=>{
   const {message= "done",status= 200 ,data= undefined, meta= undefined }= await fn(req,res,next)
   if(res.headersSent)return
   return res.status(status).json({message,data,meta})
    }
}