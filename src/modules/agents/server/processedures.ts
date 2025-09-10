import { agents } from "@/db/schema";
import { db } from "../../../db";
import { createTRPCRouter, protectedProcedures } from "../../../trpc/init";
import { agentsInsertSchema, agentsUpdateSchema } from "../schema";
import { and, count, desc, eq, getTableColumns, ilike, sql } from "drizzle-orm";
import {z} from "zod"
import {DEFAULT_PAGE,DEFAULT_PAGE_SIZE,MAX_PAGE_SIZE,MIN_PAGE_SIZE} from "@/constants"
import { TRPCError } from "@trpc/server";
export const agentsRouter=createTRPCRouter({
    updateagent:protectedProcedures.input(agentsUpdateSchema).mutation(async({input,ctx})=>{

        const[updatedagent]=await db.update(agents).set(input)
        .where(
            and(
                eq(agents.id,input.id),
                eq(agents.userid,ctx.auth.user.id)
            )
        ).returning()
        if(!updatedagent){
            throw new TRPCError({
                code:"NOT_FOUND",
                message:"agent not found"
            })
        };
        return updatedagent;
    }),

    removeagent:protectedProcedures.input(z.object({id:z.string()})).mutation(async({input,ctx})=>{
        const[removeagent]=await db.delete(agents).where(
            and(
                eq(agents.id,input.id),
                eq(agents.userid,ctx.auth.user.id)
            )
        ).returning();

        if(!removeagent){
            throw new TRPCError({
                code:"NOT_FOUND",
                message:"agent not found"
            })
        };
        return removeagent;
    }),
     getOne:protectedProcedures.input(z.object({id:z.string()})).query(async({input,ctx})=>{
        const [existingAgent]=await db.select(
{
            ...getTableColumns(agents),
            MeetingCount:sql<number>`5`
}
        ).from(agents).where(
            and(
            eq(agents.id,input.id),
            eq(agents.userid,ctx.auth.user.id)
            )
            );

            if (!existingAgent){

              throw new TRPCError({
                code:"NOT_FOUND",
                message:"Agent not found"
              })
            }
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
        .orderBy(desc(agents.createdAt),desc(agents.id))
         .limit(pageSize)
         .offset((page-1)*pageSize);


         const [total]=await db.select(
            {
                count:count()
            })
            .from(agents)
            .where(
                and(
                    eq(agents.userid,ctx.auth.user.id),
                    search?ilike(agents.name,`%${search}%`):undefined
                )
            );
         
         const totalPages=Math.ceil(total.count/pageSize);
        return {
            items:data,
            total:total.count,
            totalPages
        }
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