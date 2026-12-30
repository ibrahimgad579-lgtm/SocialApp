import mongoose, { Types } from "mongoose";


export interface IMessage {
    content:string,
    createdBy:Types.ObjectId,
}


export interface IChat {
   // ovo
    messages:IMessage[],
    createdBy:Types.ObjectId,
    participants:Types.ObjectId[],

    //ovm
    group?:string,
    groupImage?:string,
    roomId?:string,
}


const MessageSchema = new mongoose.Schema<IMessage>({
    content:{type: String, required:true},
    createdBy: { type : Types.ObjectId,ref: "User"}

},{
    timestamps: true,
    strictQuery: true
})

const ChatSchema = new mongoose.Schema<IChat>({
   messages: [MessageSchema],
   createdBy: { type : Types.ObjectId,ref: "User"},
   participants: [{ type : Types.ObjectId,ref: "User",required: true}],

   group: String,
   groupImage : String,
   roomId : String,

},{

    timestamps: true,
    strictQuery: true
})

const ChatModel = mongoose.models.Chat || mongoose.model<IChat>("Chat", ChatSchema)
export default ChatModel