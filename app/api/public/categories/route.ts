import { prisma } from "@/lib/prisma/prisma";
import { NextResponse } from "next/server";

export async function GET(){

    try{
        const category = await prisma.category.findMany({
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
                slug:true
            }
        })

        return NextResponse.json(category)

    } catch(err){
        console.error("カテゴリの取得に失敗しました",err)
        return NextResponse.json(
            {error:"カテゴリ一覧の取得に失敗しました"},
            {status:500}
        )
    }
}