import z from "zod";

export const meetingInsertSchema=z.object({
    name:z.string().min(1,{message:"name is required"}),
    agentid:z.string().min(1,{message:"agentid is required"}),
})
export const meetingUpdateSchema=meetingInsertSchema.extend({
    id:z.string().min(1,{message:"Id is required"})
})