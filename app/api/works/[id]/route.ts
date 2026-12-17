import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

type Context = {
    params:Promise<{id:string}>
}
const optionalUrlSchema = z
  .union([z.url(), z.literal("")])
  .nullable()
  .default(null)
  .transform((value) => value === "" ? null : value);
const workSchema = z.object({
    title: z.string().trim().min(1).optional(),
    slug: z.string().trim().min(1).optional(),
    description: z.string().optional(),
    content: z.string().optional(),
    technologyIds: z.array(z.string()).optional(),
    thumbnailId: z.string().nullable().optional(),
    githubUrl: optionalUrlSchema,
    demoUrl: optionalUrlSchema,
    status: z.enum(["draft", "published"]).optional()
})
export async function PATCH(
    request:Request,
    {params}:Context
){
    try{
        const session = await auth();
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        const {id} = await params
        const body = await request.json()
        const result = workSchema.safeParse(body)
        if(!result.success){
            return NextResponse.json({error:"入力に誤りあります",details:result.error.flatten()},{status:400})
        }
        const data = result.data

        const works = await prisma.work.update({
            where:{id},
            data:{
                title:data?.title,
                slug:data?.slug,
                description:data?.description,
                content:data?.content,
                status:data?.status,
                technologyIds:data?.technologyIds,
                thumbnailId:data?.thumbnailId,
                githubUrl:data?.githubUrl,
                demoUrl:data?.demoUrl,
            }
        })
        return NextResponse.json(works)

    } catch(err){
                if(err instanceof Prisma.PrismaClientKnownRequestError){
            if(err.code === "P2025"){
                return NextResponse.json(
                    {error:"記事または関連データが存在しません"},{status:404}
                )
            }
            if(err.code === "P2002"){
                return NextResponse.json(
                    {error:"このスラッグはすでに使用されています"},
                    {status:409}
                )
            }
        }
        console.error("記事更新エラー",err)
        return NextResponse.json(
            {error:"記事の更新に失敗しました"},
            {status:500}
        )
    }

}

export async function DELETE(
    _request:Request,
    {params}:Context
){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        const {id} = await params
        await prisma.work.delete({
            where:{id}
        })
        return NextResponse.json({
            message:"制作実績を削除しました"
        })

    } catch(err){
        if(err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025"){
            return NextResponse.json({error:"制作実績が存在しません"},{status:404})
        }
        console.error("制作実績削除エラー",err)
        return NextResponse.json(
            {error:"制作実績の削除に失敗しました"},
            {status:500}
        )

    }

}