import { Socket } from "socket.io"
import chatService from "../chat.service"
import { Server } from "http"



class ChatEvent{
    constructor() {}

   
    hi =(socket:Socket)=> {
        socket.on("hi",async (data:any)=>{
            await chatService.hi(data)
        })
    }

    sendMessage =(socket:Socket,io:Server)=> {
        socket.on("sendMessage",async (data:any)=>{
            console.log({data});
            await chatService.sendMessage(data,socket,io)
        })
    }
   

}
export default new ChatEvent