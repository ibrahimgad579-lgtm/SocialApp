import mongoose, { Types } from "mongoose";




export interface IComment {
    content:string,
    attachments:string[],
    folderId:string,
    createdBy:Types.ObjectId,
    postId:Types.ObjectId,
    tags?:Types.ObjectId[],
    likes?:Types.ObjectId[],
   
}

const CommentSchema = new mongoose.Schema<IComment>({
    content: { type: String, trim:true, required: function (){return !this.attachments.length} },
    attachments: [String],
    folderId:{ type: String, trim:true, required: true }, 
    createdBy:{type:Types.ObjectId,ref:"User",required:true },
    postId:{type:Types.ObjectId,ref:"Post",required:true },
    tags: [{type:Types.ObjectId, ref: "User" }],
    likes: [{type:Types.ObjectId, ref: "User" }]
    
},{
    timestamps: true,
    strictQuery: true
})

const CommentModel = mongoose.models.Comment || mongoose.model<IComment>("Comment", CommentSchema)
export default CommentModel