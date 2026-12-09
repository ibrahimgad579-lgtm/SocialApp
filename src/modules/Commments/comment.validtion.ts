import * as z from "zod"; 
import { generalRules } from "../../common/utils/generalRules";

export const createCommentSchema = {
    body: z.strictObject({
        content: z.string().trim().optional(),
        attachments: z.array(generalRules.file).optional(),
        tags: z.array(generalRules.id).optional(),
        postId: generalRules.id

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
