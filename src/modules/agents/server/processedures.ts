import { agents } from "@/db/schema";
import { db } from "../../../db";
import { createTRPCRouter, protectedProcedures } from "../../../trpc/init";
import { agentsInsertSchema } from "../schema";
import z from "zod";
import { eq, getTableColumns, sql } from "drizzle-orm";

export const agentsRouter=createTRPCRouter({
     getOne:protectedProcedures.input(z.object({id:z.string()})).query(async({input})=>{
        const [existingAgent]=await db.select(
{
            ...getTableColumns(agents),
            MeetingCount:sql<number>`5`
}
        ).from(agents).where(eq(agents.id,input.id));
        return existingAgent;
    }),
    getMany:protectedProcedures.query(async()=>{
        const data=await db.select().from(agents);
        return data;
    }),
    create:protectedProcedures.input(agentsInsertSchema).mutation(
        async({ctx,input})=>{
           const[createdAgent]=await db.insert(agents).values({
            ...input,
            userid:ctx.auth.user.id
           }).returning();
           return createdAgent;
        }
    )
})