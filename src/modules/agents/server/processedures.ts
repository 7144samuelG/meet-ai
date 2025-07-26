import { agents } from "@/db/schema";
import { db } from "../../../db";
import { createTRPCRouter, protectedProcedures } from "../../../trpc/init";
import { agentsInsertSchema } from "../schema";
import { and, eq, getTableColumns, ilike, sql } from "drizzle-orm";
import {z} from "zod"
import {DEFAULT_PAGE,DEFAULT_PAGE_SIZE,MAX_PAGE_SIZE,MIN_PAGE_SIZE} from "@/constants"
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
    getMany:protectedProcedures.input(
        z.object({
            page:z.number().default(DEFAULT_PAGE),
            pageSize:z.number().min(MIN_PAGE_SIZE).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
            search:z.string().nullish()
    })).query(async({ctx,input})=>{
        const{search,page,pageSize}=input
        const data=await db.select(
            {
            ...getTableColumns(agents),
            MeetingCount:sql<number>`5`
           }
        ).from(agents)
        .where(
            and(
                eq(agents.userid,ctx.auth.user.id),
                search?ilike(agents.name,`%${search}%`):undefined
            )
        )
        .orderBy(desc(agents.created))
        ;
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