import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"
import z from "zod"
const optionalUrlSchema = z
  .union([z.url(), z.literal("")])
  .nullable()
  .default(null)
  .transform((value) => value === "" ? null : value);
const workSchema = z.object({
    title: z.string().trim().min(1, "タイトルは必須です"),
    slug: z.string().trim().min(1, "スラッグは必須です"),
    description: z.string().default(""),
    content: z.string().default(""),
    technologyIds: z.array(z.string()).default([]),
    thumbnailId: z.string().nullable().default(null),
    githubUrl: optionalUrlSchema,
    demoUrl: optionalUrlSchema,
    status: z.enum(["draft", "published"]).default("draft")
})

export async function GET(){
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},{status:401}
            )
        }
        const works = await prisma.work.findMany({
            orderBy:{
                createdAt:"desc"
            },
        })
        return NextResponse.json(works)
    } catch(err){
        console.error("works取得エラー",err)
        return NextResponse.json(
            {error:"worksの取得に失敗しました"},
            {status:500}
        )

    }
}

export async function POST(request:Request){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認に失敗しました"}
                ,{status:401}
            )
        }
        const body = await request.json()
        const result = workSchema.safeParse(body)
    
        if(!result.success){
            return NextResponse.json(
                {error:"入力に誤りがあります",details:result.error.flatten},
                {status:400}
            )
        }
        const work = await prisma.work.create({
            data:result.data
        })
        return NextResponse.json(work,{status:201})

    } catch(err){
        if(
            err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002"
        ){
            return NextResponse.json(
                {error:"このスラッグはすでに使用されています"},{status:409}
            )
        }
        console.error("works登録エラー")
        return NextResponse.json({error:"worksの登録に失敗しました"},{status:500})

    }
}