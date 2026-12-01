import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"
import z from "zod"

export async function GET(){
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        const articles = await prisma.article.findMany({
            orderBy:{
                createdAt:"desc"
            },
                include: {
                categories: true,
                tags: true
            }
        })
        const result = articles.map((article) => ({
    ...article,
    categoryIds: article.categories.map((category) => category.id),
    tagIds: article.tags.map((tag) => tag.id),
    thumbnail: null
}))
return NextResponse.json(result)
    } catch(error){
        console.error(error)
        return NextResponse.json(
            {error:"記事の取得に失敗しました"},
            {status:500}
        )

    }
}
const articleSchema = z.object({
    title: z.string().trim().min(1, "タイトルは必須です"),
    slug: z.string().trim().min(1, "スラッグは必須です"),
    description: z.string().default(""),
    content: z.string().default(""),
    status: z.enum(["draft", "published"]).default("draft"),
    categoryIds: z.array(z.uuid()).default([]),
    tagIds: z.array(z.uuid()).default([]),
    thumbnailId: z.string().nullable().default(null),
    publishedAt: z.iso.datetime({ offset: true })
        .nullable()
        .default(null)
})

export async function POST(request:Request){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        const body = await request.json()
        const result = articleSchema.safeParse(body)
        if (!result.success) {
    return NextResponse.json(
        {
            error: "入力内容に問題があります",
            details: result.error.flatten()
        },
        { status: 400 }
    )
}
const data = result.data
        const article = await prisma.article.create({
    data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        content: data.content,
        status: data.status,
        thumbnailId: data.thumbnailId,
        publishedAt: data.publishedAt
            ? new Date(data.publishedAt)
            : null,

        categories: {
            connect: (data.categoryIds).map((id: string) => ({
                id
            }))
        },
        tags: {
            connect: (data.tagIds).map((id: string) => ({
                id
            }))
        }
    },
    include: {
        categories: true,
        tags: true
    }
})
return NextResponse.json({
        ...article,
        categoryIds: article.categories.map((category) => category.id),
        tagIds: article.tags.map((tag) => tag.id),
        thumbnail: null
    },
    { status: 201 })

    } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
            return NextResponse.json(
                { error: "このスラッグは既に使用されています" },
                { status: 409 }
            )
        }

        if (error.code === "P2025") {
            return NextResponse.json(
                { error: "指定されたカテゴリまたはタグが存在しません" },
                { status: 400 }
            )
        }
    }

    console.error("記事登録エラー:", error)

    return NextResponse.json(
        { error: "記事の登録に失敗しました" },
        { status: 500 }
    )
}

}