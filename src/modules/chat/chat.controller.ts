import { Router } from "express";
import CS from "./chat.service";
import { authentication } from "../../common/middleware/authentication";
const chatRouter = Router({mergeParams:true})

chatRouter.get("/",authentication,CS.getporfile)
chatRouter.post("/",authentication,CS.createChatGroup) 

export default chatRouter