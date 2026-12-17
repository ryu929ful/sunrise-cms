import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { siteSettingSchema } from "@/validation/settings/siteSettingSchema"
import { NextResponse } from "next/server"
export async function PATCH(request:Request){
    try{
        const session = await auth()
        const email = session?.user?.email
        if (!email) {
        return NextResponse.json(
            { error: "認証が必要です" },
            { status: 401 }
        );
        }
        const body = await request.json()
        const result = siteSettingSchema.partial().safeParse(body)
        if(!result.success){
            return NextResponse.json({error:"入力に誤りがあります",details:result.error.flatten()},{status:400})
        }
        const data = result.data
    
        const users = await prisma.siteSettings.upsert({
            where: { id: "main" },
            update: {
                ...data,
            },
            create: {
                id: "main",
                siteName: data.siteName ?? "Sunrise CMS",
                siteDescription: data.siteDescription ?? "",
                siteUrl: data.siteUrl ?? "",
            },
        })
        return NextResponse.json(users)
    } catch(err){
        if(err instanceof Prisma.PrismaClientKnownRequestError){
            if(err.code === "P2025"){
                return NextResponse.json({error:"ユーザーデータが存在しません"})
            }
            if(err.code === "P2002"){
                return NextResponse.json({error:"このEmailadressは既に使用されています"},{status:409})
            }
        }
        console.error("ユーザー更新エラー")
        return NextResponse.json(
            {error:"ユーザー更新に失敗しました"},
            {status:500}
        )
    }


}