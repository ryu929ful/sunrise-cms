import { prisma } from "@/lib/prisma/prisma"
import { NextResponse } from "next/server"

type Props = {
    params:Promise<{slug:string}>
}

export async function GET(request:Request,{params}:Props) {
    try{
        const {slug} = await params
        const article = await prisma.article.findFirst({
            where:{
                slug,
                status:"published",
                OR:[
                    {
                        publishedAt:null
                    },
                    {
                        publishedAt:{lte:new Date()}
                    }
                ]
            },
            include: {
                categories: true,
                tags: true,
                thumbnail: true,
            },
        })
        if(!article){
            return NextResponse.json(
                {error:"記事の取得に失敗しました"},
                {status:404}
            )
        }
        return NextResponse.json(article)
    } catch(err){
        console.error("記事の取得に失敗しました",err)
        return NextResponse.json(
            {error:"記事の取得に失敗しました"},
            {status:500}
        )

    }
}