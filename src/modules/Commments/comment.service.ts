import express, { type NextFunction,type Request,type Response } from 'express'
import { AppError } from '../../common/utils/globalErrorHandling'
import { DBRepository } from '../../DB/repositories/db.repository'
import  UserReository  from '../../DB/repositories/user.repositories'
import { successResponse } from '../../common/utils/success.response'
import { Types } from 'mongoose'
import redisService from '../../common/service/redis.service'
import commentRepositories from '../../DB/repositories/comment.repositories '
import postRepositories from '../../DB/repositories/post.repositories'
import { postAvailability } from '../../common/utils/post.availability'
import { AllowEnum } from '../../common/enum/post.enum'





class CommentService {

    private readonly _userRepo = UserReository
    private readonly _CommentRepo = commentRepositories
    private readonly _postRepo = postRepositories

    constructor() { }

        
    createComment = successResponse(
    async (req:Request, res:Response, next :NextFunction)=>{
        
      const { content ,postId, tags } = req.body;

      const post = await this._postRepo.findOne({
        filter:{
          _id: new Types.ObjectId(postId),
          $or: [...postAvailability(req)],
          allowComment: AllowEnum.allow
        }
      })
      if(!post) throw new AppError("post not fount")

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
            if (user._id.toString() === req.user._id.toString())
                  throw new AppError("you can not tag to your self");

              const tokens = await redisService.getFCMs(user._id);

              fcmTokens.push(...tokens);
              mentions.push(user._id);
          }
      }
      
      const Comment  = await this._CommentRepo.create({
        content,
        tags:mentions,
        createdBy:req.user._id,
        postId:post._id
         
      })

      if(!Comment){
        throw new AppError("fila to create Comment")
      }

      return { 
        status: 201,
        data: Comment
      }


        }
  )
  getPostComments = successResponse(
    async (req: Request, res: Response, next: NextFunction) => {

        const { postId } = req.params;

        let { page = 1, limit = 10 } = req.query as {
            page: string,
            limit: string
        };

        const post = await this._postRepo.findOne({
            filter: {
                _id: postId,
                $or: [...postAvailability(req)]
            }
        });

        if (!post) {
            throw new AppError("post not found", 404);
        }

        const { data, meta } = await this._CommentRepo.paginate({
            search: {
                postId: post._id
            },
            page,
            limit,
            sort: { createdAt: -1 },
            
        });

        return {
            status: 200,
            data,
            meta
        };
    }
);
  updateComment = successResponse(
  async (req: Request, res: Response, next: NextFunction) => {

      const { commentId } = req.params;
      const { content } = req.body;

      const comment = await this._CommentRepo.findOne({
          filter: {
              _id: commentId,
              createdBy: req.user._id
          }
      });

      if (!comment) {
          throw new AppError("comment not found or notAuthorized", 400);
      }

      if (content !== undefined) {
          comment.content = content;
      }

      await comment.save();

      return {
          status: 200,
          data: comment
      };
  }
);
}
export default new CommentService