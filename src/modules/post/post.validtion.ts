import * as z from "zod"; 
import { AllowEnum, AvailabilltyEnum} from "../../common/enum/post.enum";
import { generalRules } from "../../common/utils/generalRules";

export const createPostSchema = {
    body: z.strictObject({
        content: z.string().trim().optional(),
        attachments: z.array(generalRules.file).optional(),
        tags: z.array(generalRules.id).optional(),
        allowComment: z.enum(AllowEnum).default(AllowEnum.allow),
        availability: z.enum(AvailabilltyEnum).default(AvailabilltyEnum.public),

    }).superRefine((args, ctx) => {
        if (!args.content && !args.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "content is required",
                path: ["content"]
            })
        }

        if (args.tags?.length) {
            const uniqueTags = new Set(args.tags)

            if (uniqueTags.size !== args.tags.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "Duplicate tags",
                    path: ["tags"]
                })
            }
        }
    })
}

export const updataPostSchema = {
    body: z.strictObject({
        content: z.string().trim().optional(),
        attachments: z.array(generalRules.file).optional(),
        tags: z.array(generalRules.id).optional(),
        allowComment: z.enum(AllowEnum).default(AllowEnum.allow),
        availability: z.enum(AvailabilltyEnum).default(AvailabilltyEnum.public),
        removeTags: z.array(generalRules.id).optional(),
        removeFiles: z.array(z.string()).optional(),
        
    }).superRefine((args, ctx) => {
        if (!args.content && !args.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "content is required",
                path: ["content"]
            })
        }

        if (args.tags?.length) {
            const uniqueTags = new Set(args.tags)

            if (uniqueTags.size !== args.tags.length) {
                ctx.addIssue({
                    code: "custom",
                    message: "Duplicate tags",
                    path: ["tags"]
                })
            }
        }
    })
}