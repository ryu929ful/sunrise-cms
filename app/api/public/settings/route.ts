import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma/prisma"

export async function GET(){
    try{
        const settings = prisma.siteSettings.findUnique({
            where:{id:"main"},
            select:{
                siteName:true,
                siteDescription:true,
                siteUrl:true
            }
        })
        if(!settings){
            return NextResponse.json(
                {error:"設定情報が見当たりません"},
                {status:404}
            )
        }
        return NextResponse.json(settings)

    } catch(err){
        console.error("サイト情報に取得に失敗しました",err)
        return NextResponse.json(
            {error:"サイト情報が見当たりません"},
            {status:500}
        )

    }

}