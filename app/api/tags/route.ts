import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { tagSchema } from "@/validation/tags/tagSchema"
import { NextResponse } from "next/server"

export async function GET(){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json({error:"承認が必要です"},{status:401})
        }
        const tag = await prisma.tag.findMany({
            orderBy:{
                name:"asc"
            }
        })
        return NextResponse.json(tag)
    } catch (err){
        console.error("タグ取得エラー",err)
        return NextResponse.json({error:"タグの取得に失敗しました"},{status:500})
    }
}
export async function POST(request:Request){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json({error:"承認が必要です"},{status:401})
        }
        const body = await request.json()
        const result = tagSchema.safeParse(body)
    
        if(!result.success){
            return NextResponse.json({
                error:"入力に誤りがあります"
            },
            {
                status:400
            }
        )
        }
    const tags = await prisma.tag.create({
        data:result.data
    })
    return NextResponse.json(tags,{status:201})

    } catch(err){
        if(err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002"
        ){
            return NextResponse.json({error:"このスラッグはすでに使われています"},{status:409})
        }
            console.error("タグ登録エラー:", err)

        return NextResponse.json(
            { error: "タグの登録に失敗しました" },
            { status: 500 }
        )

    }
}