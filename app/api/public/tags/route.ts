import { prisma } from "@/lib/prisma/prisma"
import {NextResponse } from "next/server"

export async function GET(){
    try{
        const tags = await prisma.tag.findMany({
            where:{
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
            orderBy:{
                name:"asc"
            },
            select:{
                id:true,
                name:true,
                slug:true,
            }
        })

        return NextResponse.json(tags)

    } catch(err){
        console.error("タグの一覧取得に失敗しました",err)

        return NextResponse.json(
            {err:"タグの一覧取得に失敗しました"},
            {status:500}
        )
    }
}