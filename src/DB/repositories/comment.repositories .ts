import { Model } from "mongoose";
import { DBRepository } from "./db.repository";
import CommentModel, { IComment } from "../models/comment.model";




 class CommentReository extends DBRepository<IComment> {

    constructor(public readonly model:Model<IComment> = CommentModel) {
        super(model)
    }

  
}

export default new CommentReository()