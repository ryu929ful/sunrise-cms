import { auth } from "@/auth"
import { prisma } from "@/lib/prisma/prisma"
import { siteSettingSchema } from "@/validation/settings/siteSettingSchema";
import { NextResponse } from "next/server"

export async function GET(){
    try{
        const session = await auth();
        if(!session){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        const settings = await prisma.siteSettings.findUnique({
            where:{
                id:"main"
            }
        })
        return NextResponse.json(settings)

    } catch (err){
        console.error(err)
        NextResponse.json(
            {error:"設定の取得に失敗しました"},
            {status:500}
        )
    }
}
export async function PATCH(request:Request){
    const session = await auth()
    if(!session){
        NextResponse.json({
            error:"承認が必要です"
        },{
            status:401
        })
    }
    const body = await request.json()
    const result = siteSettingSchema.safeParse(body)
    if(!result){
        NextResponse.json(
            {error:"入力値に誤りがあります"},
            {status:404})
    }
    const data = result.data

    try{
        const settings = await prisma.siteSettings.upsert({
            where:{
                id:"main"
            },
            create:{
                id:"main",
                siteName:data?.siteName as string,
                siteDescription:data?.siteDescription,
                siteUrl:data?.siteUrl
            },
            update:{
                siteName:data?.siteName,
                siteDescription:data?.siteDescription,
                siteUrl:data?.siteUrl
            }
        })
        return NextResponse.json(settings)
    } catch (err){
        console.error(err)
        NextResponse.json(
            {error:"設定情報の更新に失敗しました"},
            {status:500}
        )
    }


}