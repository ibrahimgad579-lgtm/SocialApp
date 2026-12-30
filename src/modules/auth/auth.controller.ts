import { Router } from "express";
import AS from "./auth.service";
import { Validation } from "../../common/middleware/validtion";
import { signUpSchema } from "./auth.validtion";
import { authentication } from "../../common/middleware/authentication";
import chatRouter from "../chat/chat.controller";
const authRouter = Router()

authRouter.use("/:userId/chat",chatRouter)

authRouter.post("/signup",Validation(signUpSchema),AS.signUp)
authRouter.post("/signIn",AS.signIn)
authRouter.get("/porfile",authentication,AS.porfile)

export default authRouter