import express, { type NextFunction,type Request,type Response } from 'express'
import userModel, { IUser } from '../../DB/models/user.model'
import { AppError } from '../../common/utils/globalErrorHandling'
import { DBRepository } from '../../DB/repositories/db.repository'
import { UserReository } from '../../DB/repositories/user.repositories'


class AuthService {

    private readonly _userRepo = new UserReository()

    constructor() {
        
     }

        
  signUp = async (req:Request, res:Response, next :NextFunction)=>{
    
    let {email,fName,lName,password,gender,phone}: IUser =req.body
    
    

    const emailExist = await this._userRepo.findOne({ filter: {email}})
    if (emailExist){
        throw new AppError("email already exist ", 409)
    }
    const user = await this._userRepo.create({
        email,
        fName,
        lName,
        password,
        gender,
        phone
    }as Partial<IUser>)
    res.status(200).json({message:"done" , user})

    }
}
export default new AuthService