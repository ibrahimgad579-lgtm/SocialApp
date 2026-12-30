import { Model } from "mongoose";
import { DBRepository } from "./db.repository";
import ChatModel, { IChat } from "../models/chat.model";




 class ChatReository extends DBRepository<IChat> {

    constructor(public readonly model:Model<IChat> = ChatModel) {
        super(model)
    }

  
}

export default new ChatReository()