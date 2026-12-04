import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma/prisma"

export async function GET(){
    try{
        const media = await prisma.media.findMany({
            where:{
                OR:[
                    {
                        articles:{
                            some:{
                                status:"published",
                                OR:[
                                    {publishedAt:null},
                                    {publishedAt:{lte:new Date()}}
                                ]
                            }
                        }
                    },
                    {
                        works:{
                            some:{
                                status:"published"
                            }
                        }
                    }
                ]
            },
            orderBy:{
                createdAt:"desc"
            },
            select:{
                id:true,
                fileName:true,
                url:true,
                createdAt:true
            }
        })

        return NextResponse.json(media)

    } catch(err){
        console.error(err,"画像データの取得に失敗しました")
        return NextResponse.json(
            {error:"画像データ一覧の取得に失敗しました。"},
            {status:500}
        )
    }
}