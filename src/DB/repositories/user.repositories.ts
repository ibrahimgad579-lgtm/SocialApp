import { Model } from "mongoose";
import userModel, { IUser } from "../models/user.model";
import { DBRepository } from "./db.repository";




 class UserReository extends DBRepository<IUser> {

    constructor(public readonly model:Model<IUser> = userModel) {
        super(model)
    }

}

export default new UserReository()