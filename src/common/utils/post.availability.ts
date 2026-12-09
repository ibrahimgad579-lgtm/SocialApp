import { Request } from "express"
import { AvailabilltyEnum } from "../enum/post.enum"


export const postAvailability = (req: Request)=>{
    return [ 
        {availability: AvailabilltyEnum.public},
        {availability: AvailabilltyEnum.onlyMy , createdBy:req.user._id},
        {availability: AvailabilltyEnum.friend , createdBy: {$in: [...(req.user.friends || [] ), req.user._id] } },
        {tags: {$in: [req.user._id]}}
      ]
}