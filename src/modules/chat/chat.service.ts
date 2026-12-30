import express, { type NextFunction,type Request,type Response } from 'express'
import { successResponse } from '../../common/utils/success.response'
import chatRepositories from '../../DB/repositories/chat.repositories'
import { AppError } from '../../common/utils/globalErrorHandling'
import { Socket } from 'socket.io'
import  UserReository  from '../../DB/repositories/user.repositories'
import { ne } from 'zod/v4/locales'
import { Server } from 'http'
import { Types } from 'mongoose'
import { randomUUID } from 'crypto'



class ChatService {

    private readonly _chatRepo = chatRepositories;
    private readonly _userRepo = UserReository

    constructor() {}
//============graphql============

//===================rest apis================
getporfile =successResponse( async (req:Request, res:Response, next :NextFunction)=>{
    
    const {userId}= req.params
    const chat = await this._chatRepo.findOne({
        filter: {
            participants:{$all:[userId,req.user._id]},
            group:{$exists:false}
        },
        options:{
            populate:[
                {
                    path:"participants"
                }
            ]
        }
    })
    if(!chat)throw new AppError("CHAT NOT FOUND",400)

    return{
        data:{ chat}
    }
     });
createChatGroup = successResponse(async (req: Request, res: Response, next: NextFunction) => {
        const { group, participants } = req.body;
    
        const mappedUsers = [...new Set(participants.map((user: string) => {
            return Types.ObjectId.createFromHexString(user);
        }))] as Types.ObjectId[];
    
        const users = await this._userRepo.find({
            filter: {
                _id: { $in: mappedUsers },
                friends: { $in: [req.user._id] }
            }
        });
    
        if (mappedUsers.length !== users.length)
            throw new AppError("some of user not exist");
    
        let groupImage = '';
        let roomId = randomUUID();
    
        /* if (req.file) {
            groupImage = await s3Service.uploadFile({
                file: req.file,
                path: `chat/${roomId}`
            }) as string;
        } */
        mappedUsers.push(req.user._id)
        const chat = await this._chatRepo.create({
            createdBy: req.user._id,
            group,
            groupImage,
            roomId,
            messages: [],
        });
        return{
            data: chat
        }
    }); 
    getChatGroup = successResponse(async (req: Request, res: Response, next: NextFunction) => {
        const { groupId } = req.params;
    
        const { page = 1, limit = 5 } = req.query as unknown as {
            page?: number;
            limit?: number;
        };
    
        const chat = await this._chatRepo.findOne({
            filter: {
                _id: groupId,
                participants: { $all: [req.user._id] },
                group: { $exists: true }
            },
            projection: {
                messages: {
                    $slice: [-(page * limit), limit]
                }
            },
            options: {
                populate: [
                    {
                        path: "participants"
                    },
                    {
                        path:"messages.createdBy"
                    }
                ]
            }
        });
    
        if (!chat) throw new AppError("chat not found", 404);
    
        return {
           data:{ chat}
        };
    });        
//==================== socket io ===============
    hi = async (data:any)=>{
        return data
    }

    sendMessage = async (data:any,socket:Socket,io:Server)=>{
        const {sendTO , content} = data
        const createdBy = socket.data.user._id

        const user =await this._userRepo.findById({id:sendTO})
        if(!user)throw new AppError("sendTo user not exist")

        const chat = await this._chatRepo.findOneAndUpdate({
            filter:{
                participants:{$all:[sendTO,createdBy]},
                group:{$exists:false}
        }, 
        update:{
          $push:{
            message:{
                content,
                createdBy
            }
          }
        }
        })
        if(!chat){
            await this._chatRepo.create({
                participants:[sendTO,createdBy],
                createdBy,
                messages:[{
                    content,
                    createdBy
                }]
            })
        }



        return data
    }

}
export default new ChatService