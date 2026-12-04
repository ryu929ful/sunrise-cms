import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"

export async function GET(){
    try{
        const works = await prisma.work.findMany({
            where:{
                status:"published"
            },
            orderBy:{
                createdAt:"desc"
            },
            select:{
                id:true,
                title:true,
                slug:true,
                description:true,
                technologyIds:true,
                githubUrl:true,
                demoUrl:true,
                createdAt:true,
                thumbnail:{
                    select:{
                        id:true,
                        url:true,
                        fileName:true
                    }
                }
            }
        })
        return NextResponse.json(works)

    } catch(err){
        console.error("制作実績の取得に失敗しました。",err)

        return NextResponse.json(
            {error:"制作実績一覧の取得に失敗しました"},
            {status:500}
        )
    }
}