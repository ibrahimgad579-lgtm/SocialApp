import express, { type NextFunction,type Request,type Response } from 'express'
import { AppError } from '../../common/utils/globalErrorHandling'
import { DBRepository } from '../../DB/repositories/db.repository'
import  UserReository  from '../../DB/repositories/user.repositories'
import { successResponse } from '../../common/utils/success.response'
import postRepositories from '../../DB/repositories/post.repositories'
import { Types } from 'mongoose'
import redisService from '../../common/service/redis.service'
import { AvailabilltyEnum } from '../../common/enum/post.enum'
import { postAvailability } from '../../common/utils/post.availability'




class PostService {

    private readonly _userRepo = UserReository
    private readonly _postRepo = postRepositories

    constructor() { }

        
    createPost = successResponse(
    async (req:Request, res:Response, next :NextFunction)=>{
        
      const { content, allowComment, availability, tags } = req.body;

      let fcmTokens: string[] = [];
      let mentions: Types.ObjectId[] = [];

      if (tags?.length) {
          const users = await this._userRepo.find({
            filter: {
              _id: { $in: tags }
          }
          });

          if (users.length != tags.length) {
              throw new AppError("some of id tags not exist");
          }

          for (const user of users) {
              if (user._id.toString == req.user._id.toString)
                  throw new AppError("you can not tag to your self");

              const tokens = await redisService.getFCMs(user._id);

              fcmTokens.push(...tokens);
              mentions.push(user._id);
          }
      }
      
      const post  = await this._postRepo.create({
        content,
        allowComment,
        availability,
        tags:mentions,
        createdBy:req.user._id,
         
      })

      if(!post){
        throw new AppError("fila to create post")
      }

      return { 
        status: 201,
        data: post
      }


        }
  )


  updatePost = successResponse(
    async (req: Request, res: Response, next: NextFunction) => {
        let { content, allowComment, tags, availability, removeTags, removeFiles} = req.body;
        const { postId } = req.params;

        const post = await this._postRepo.findOne({
            filter: {
                _id: postId,
                createdBy: req.user._id
            }
        });

        if (!post) {
            throw new AppError("post not found or notAuthorized", 400);
        }

        if (removeFiles?.length) {
            const validFiles = removeFiles.filter((file: string) => {
                return post.attachments.includes(file);
            });

            if (validFiles.length)
                throw new AppError("some of key not exist");
          //  await s3Service.deleteFiles(removeFiles);
            post.attachments = post.attachments.filter((key: string) => {
                return !removeFiles.includes(key);
            });
        }
        const updataTags = new Set(post.tags?.map(id=> id.toString()))
        removeTags?.forEach((element : string) => {
          updataTags.delete(element)
        });
        let fcmTokens: string[] = [];
        
        if (tags?.length) {
            const users = await this._userRepo.find({
              filter: {
                _id: { $in: tags }
            }
            });
  
            if (users.length != tags.length) {
                throw new AppError("some of id tags not exist");
            }
  
            for (const user of users) {
                if (user._id.toString() == req.user._id.toString()){
                   throw new AppError("you can not tag to your self");
                  }
                  updataTags.add(user._id.toString());
                const tokens = await redisService.getFCMs(user._id);
                fcmTokens.push(...tokens);
                
            }
        }
        post.tags = [...updataTags].map((id)=> Types.ObjectId.createFromHexString(id))
        
        if(availability != undefined) post.availability = availability
        if(content != undefined) post.content = content
        if(allowComment != undefined) post.allowComment = allowComment

        await post.save()

        return { 
          status: 201,
          data: post
        }
    }
);
   getPost = successResponse(
       async (req: Request, res: Response, next: NextFunction) => {
    

      /* const posts = await this._postRepo.find({
          filter: {
            $or : [ ...postAvailability(req) ]
          }
      }); */

      let { page = 1, limit = 2 } = req.query as { page: string, limit: string }
      

      const {data,meta} = await this._postRepo.paginate({
        limit,
        page
        
    })


      return { 
        status: 201,
        data,
        meta
      }
  }
);

likePost = successResponse(
  async (req: Request, res: Response, next: NextFunction) => {
      const { postId } = req.params;
      const { flag } = req.query;

      let updateQuery: any = {
          $addToSet: { likes: req.user._id }
      };

      if (flag == "dislike") {
          updateQuery = {
              $pull: { likes: req.user._id }
          };
      }

      const post = await this._postRepo.findOneAndUpdate({
          filter: {
              _id: postId,
              $or: [...postAvailability(req)]
          },
          update: updateQuery
      });

      return {
          data: post,
          statusCode: 200
      };
  }
);

}
export default new PostService