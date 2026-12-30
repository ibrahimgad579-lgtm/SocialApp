import { Socket } from "socket.io"
import chatEvents from "./chat.events"
import { Server } from "http"



class ChatGateway {
    constructor() {}

   registerEvents =async (socket:Socket,io:Server) => {
  
    chatEvents.hi(socket)
    chatEvents.sendMessage(socket,io)



   }

}
export default new ChatGateway