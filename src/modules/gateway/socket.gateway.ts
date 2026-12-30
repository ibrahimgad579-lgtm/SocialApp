import { Server as httpServer} from "http";
import { Server,type Socket } from "socket.io";


import { decode_and_fetch_user } from "../../common/middleware/authentication";
import redisService from "../../common/service/redis.service";
import chatGateway from "../chat/gateway/chat.gateway";
import { any } from "zod";

class SocketGateway {
    constructor() {}
   
        initIo = async (httpServer: httpServer) => {
            const io = new Server(httpServer,{
                cors: {
                    origin: "*"
                }
               })
       
    
        io.use(async (socket, next) => {
            try {
                const authorization = socket.handshake.auth.authorization || socket.handshake.headers.authorization;
                const result = await decode_and_fetch_user(authorization);
                const user = result?.data;
        
                socket.data.user = user;
        
                next();
    
            } catch (error: any) {
                console.log(error.message);
            }
        })
    
        io.on("connection", async (socket: Socket) => {
            await redisService.addSocket({
                userId: socket.data.user._id,
                SocketId: socket.id
            });
    
            console.log("before", await redisService.getSockets(socket.data.user._id));
    

          await chatGateway.registerEvents



            socket.on("disconnect", async () => {
                await redisService.removeSocket({
                    userId: socket.data.user._id,
                    SocketId: socket.id
                });
    
                console.log("after", await redisService.getSockets(socket.data.user._id));
            })
        })
    }
}
export default new SocketGateway()
