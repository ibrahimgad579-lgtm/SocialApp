import { Router } from "express";
import PS from "./post.service";
import { Validation } from "../../common/middleware/validtion";
import { authentication } from "../../common/middleware/authentication";
import { createPostSchema, updataPostSchema } from "./post.validtion";
const postRouter = Router()

postRouter.post("/",authentication,Validation(createPostSchema),PS.createPost)
postRouter.patch("/:postId",authentication,Validation(updataPostSchema),PS.updatePost)
postRouter.get("/",authentication,PS.getPost)
postRouter.patch("/like/:postId",authentication,PS.likePost)

export default postRouter