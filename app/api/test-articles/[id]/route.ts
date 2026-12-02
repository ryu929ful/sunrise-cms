import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const articleSchema = z.object({
    title: z.string().trim().min(1).optional(),
    slug: z.string().trim().min(1).optional(),
    description: z.string().optional(),
    content: z.string().optional(),
    status: z.enum(["draft", "published"]).optional(),
    thumbnailId: z.string().nullable().optional(),
    publishedAt: z.iso.datetime({ offset: true })
        .nullable()
        .optional(),
    categoryIds: z.array(z.uuid()).optional(),
    tagIds: z.array(z.uuid()).optional()
})

type Context = {
    params: Promise<{ id: string }>
}
export async function PATCH(
    request:Request,{params}:Context
){
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},{status:401}
            )
        }
        const {id} = await params
        const body = await request.json()
        const result = articleSchema.safeParse(body)
        if(!result.success){
            return NextResponse.json({
                error:"入力内容に誤りがあります",
                details:result.error.flatten
            },
            {status:400}
            )
        }
        const data = result.data

        const article = await prisma.article.update({
            where:{id},
             data: {
                title: data.title,
                slug: data.slug,
                description: data.description,
                content: data.content,
                status: data.status,
                thumbnailId: data.thumbnailId,
                publishedAt:
                    data.publishedAt === undefined
                        ? undefined
                        : data.publishedAt === null
                            ? null
                            : new Date(data.publishedAt),

                categories:
                    data.categoryIds === undefined
                        ? undefined
                        : {
                            set: data.categoryIds.map(
                                (id) => ({ id })
                            )
                        },

                tags:
                    data.tagIds === undefined
                        ? undefined
                        : {
                            set: data.tagIds.map(
                                (id) => ({ id })
                            )
                        }
            },
            include: {
                categories: true,
                tags: true
            }
        })
        return NextResponse.json({
            ...article,
            categoryIds:article.categories.map((item) => item.id),
            tagIds:article.tags.map((item) => item.id),
            thumbnail:null
        })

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
    _request:Request,{params}:Context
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
        await prisma.article.delete({
            where:{id}
        })
        return NextResponse.json({
            message:"記事を削除しました"
        })
    } catch(err){
        if(
            err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2025"
        ){
            return NextResponse.json(
                {error:"記事が存在しません"},{status:404}
            )
        }
        console.error("記事削除エラー",err)
        return NextResponse.json(
            {error:"記事の削除に失敗しました"},
            {status:500}
        )
    }
}