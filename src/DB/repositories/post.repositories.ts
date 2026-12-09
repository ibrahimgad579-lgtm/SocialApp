import { Model } from "mongoose";
import { DBRepository } from "./db.repository";
import PostModel, { IPost } from "../models/post.model";




 class PostReository extends DBRepository<IPost> {

    constructor(public readonly model:Model<IPost> = PostModel) {
        super(model)
    }

  
}

export default new PostReository()