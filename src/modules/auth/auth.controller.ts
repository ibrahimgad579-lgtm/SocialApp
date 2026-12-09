import { Router } from "express";
import AS from "./auth.service";
import { Validation } from "../../common/middleware/validtion";
import { signUpSchema } from "./auth.validtion";
import { authentication } from "../../common/middleware/authentication";
const authRouter = Router()

authRouter.post("/signup",Validation(signUpSchema),AS.signUp)
authRouter.get("/porfile",authentication,AS.porfile)

export default authRouter