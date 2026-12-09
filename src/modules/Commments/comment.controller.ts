import { Router } from "express";
import CS from "./comment.service";
import { Validation } from "../../common/middleware/validtion";
import { authentication } from "../../common/middleware/authentication";
import { createCommentSchema} from "./comment.validtion";
const CommentRouter = Router()

CommentRouter.post("/",authentication,Validation(createCommentSchema),CS.createComment)
CommentRouter.get("/:postId/comments",authentication,CS.getPostComments)
CommentRouter.patch("/:commentId",authentication,CS.updateComment)

export default CommentRouter