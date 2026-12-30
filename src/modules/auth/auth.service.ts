import express, { type NextFunction,type Request,type Response } from 'express'
import userModel, { IUser } from '../../DB/models/user.model'
import { AppError } from '../../common/utils/globalErrorHandling'
import { DBRepository } from '../../DB/repositories/db.repository'
import  UserReository  from '../../DB/repositories/user.repositories'
import jwt from 'jsonwebtoken'
import { Compare } from '../../common/middleware/security/hash'
import { successResponse } from '../../common/utils/success.response'
import { Encrypt } from '../../common/middleware/security/encrypt'
import chatRepositories from '../../DB/repositories/chat.repositories'
import { tr } from 'zod/v4/locales'


class AuthService { 

    private readonly _userRepo = UserReository
    private readonly _chatRepo = chatRepositories;
    constructor() {}

     //================================ rest api=============
        
signUp = successResponse(
    async (req:Request, res:Response, next :NextFunction)=>{
    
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
            phone:phone? Encrypt(phone): null,
        }as Partial<IUser>)

       return{
        status:201,
        data: user
       }
    
        }
  )

signIn = successResponse(
        async (req:Request, res:Response, next :NextFunction)=>{
    
        const {email,password}:IUser= req.body
        const user = await this._userRepo.findOne({ 
            filter: {email}
        })
        if (!user){ throw new AppError("email already exist ", 400)}

        if (!Compare(password, user.password)) {
            throw new AppError("Invalid password", 401);
        }
 
         const access_token =jwt.sign({ id: user._id},"ahmed123",{
             expiresIn:60*5,
         });
         const refresh_token=jwt.sign({ id: user._id},"ahmed123",{
            expiresIn:60*5,
         });
            return {
                message: "Done",
                data: {access_token,refresh_token}
            }

        })

porfile =successResponse( async (req:Request, res:Response, next :NextFunction)=>{
    
           const user= await this._userRepo.findOne({
            filter:{_id: req.user._id},
            options:{
                populate:[
                    {
                        path: "friends"
                    }
                ]
            }
           })
           const groups = await this._chatRepo.find({
            filter:{
                participants:{$in:[req.user._id]},
                group:{$exists:true}
            }
           })
           return { data : { user,groups }}
            })

            //=================== graphql=============

      createUser = (args:any,users:any)=>{
        const { id, name, age, gender } = args
        const userExist = users.find((user:any) => user.id == id)
        if (userExist) throw new AppError("id already exist")
        users.push({id,name,age,gender})
        return {id,name,age,gender}
      }      



}
export default new AuthService