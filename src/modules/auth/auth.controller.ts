import { Router } from "express";
import AS from "./auth.service";
import { Validation } from "../../common/middleware/validtion";
import { signUpSchema } from "./auth.validtion";
const authRouter = Router()

authRouter.post("/signup",Validation(signUpSchema),AS.signUp)

export default authRouter