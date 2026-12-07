import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"

type Props = {
    params:Promise<{slug:string}>
}

export async function GET(request:Request,{params}:Props){
    try{
        const {slug} = await params
        const work = await prisma.work.findFirst({
            where:{
                slug,
                status:"published"
            },
            select:{
            id: true,
            title: true,
            slug: true,
            description: true,
            content: true,
            technologyIds: true,
            githubUrl: true,
            demoUrl: true,
            createdAt: true,
            updatedAt: true,
            thumbnail: {
            select: {
                id: true,
                url: true,
                fileName: true,
            },
        },
            }
        })
        if(work){
            return NextResponse.json(work)
        }
    } catch(err){
        console.error("works詳細エラー",err)
        return NextResponse.json(
            {message:"制作実績の取得に失敗しました"},
            {status:500}
        )

    }
    return
}