import { Model } from "mongoose";
import userModel, { IUser } from "../models/user.model";
import { DBRepository } from "./db.repository";




export class UserReository extends DBRepository<IUser> {

    constructor(public readonly model:Model<IUser> = userModel) {
        super(model)
    }

    createUser = async(data: Partial<IUser>) => {
        return await this.model.create([data])
    };
}