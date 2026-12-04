import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"

export async function GET(){
    try{
        const articles = await prisma.article.findMany({
            where:{
                status:"published", 
                OR:
                [
                    {publishedAt:null},
                    {publishedAt:{lte:new Date()}}
                ]
            },
            orderBy:{
                createdAt:"asc"
            },
            include:{
                categories:true,
                tags:true,
                thumbnail:true
            }
        })
        return NextResponse.json(
            articles
        )

    } catch(err){
        console.error("記事一覧取得に失敗しました",err);

        return NextResponse.json(
            {error:"記事一覧取得に失敗しました"},
            {status:500}
        )

    }
}