import { PORT } from './config/config.service';
import express, { type NextFunction,type Request,type Response } from 'express'
import cors from 'cors'
import helmet from 'helmet';
import {rateLimit} from 'express-rate-limit'
import { AppError, GlobalErrorHandling } from './common/utils/globalErrorHandling';
import authRouter from './modules/auth/auth.controller';
import ConnectionDB from './DB/connectionDB';
import  RedisService  from './common/service/redis.service';
import postRouter from './modules/post/post.controller';
import CommentRouter from './modules/Commments/comment.controller';
import { createHandler } from 'graphql-http/lib/use/http';
import { graphql_schema } from './modules/graphql/graphql.fields';
import{Server} from 'socket.io'
import { decode_and_fetch_user } from './common/middleware/authentication';
import socketGateway from './modules/gateway/socket.gateway';
import chatRouter from './modules/chat/chat.controller';


const app = express();
const port = PORT 
const limiter = rateLimit({
    windowMs :60 * 5 * 1000,
    limit: 20,
    message:{
        success:false,
        message:"Too Many Request Game Over"
    }
})

const bootstrap =async () => {
    app.use("/graphql",createHandler({schema:graphql_schema}))
    app.use(express.json(),cors(),helmet(), limiter)

    await ConnectionDB();
    await RedisService.connect();
    app.get('/', (req:Request, res:Response, next :NextFunction) =>{
        res.status(200).json({message:"hello on my app"})
    })
 

    app.use("/auth",authRouter);
    app.use("/post",postRouter);
    app.use("/comment",CommentRouter);
    app.use("/chat",chatRouter);

    app.use("{/*demo}",(req:Request, res:Response, next :NextFunction)=>{
       throw new AppError(`Url: ${req.originalUrl} with method:${req.method} not found`, 404)
    })


    app.use(GlobalErrorHandling)

   const httpServer = app.listen(port,()=> console.log(`app listening on port ${port}!  `))
   await socketGateway.initIo(httpServer)


}
export default bootstrap;