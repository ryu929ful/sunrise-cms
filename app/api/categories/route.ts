import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { categorySchema } from "@/validation/categories/categoryTypes"
import { NextResponse } from "next/server"

export async function GET(){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json({error:"承認が必要です"},{status:401})
        }
        const categories = await prisma.category.findMany({
            orderBy:{
                name:"asc"
            }
        })
        return NextResponse.json(categories)
    } catch (err){
        console.error("カテゴリ取得エラー",err)
        return NextResponse.json({error:"カテゴリの取得に失敗しました"},{status:500})
    }
}
export async function POST(request:Request){
    try {
        const session = await auth()
        if(!session?.user){
            return NextResponse.json({error:"承認が必要です"},{status:401})
        }
        const body = await request.json()
        const result = categorySchema.safeParse(body)
    
        if(!result.success){
            return NextResponse.json({
                error:"入力に誤りがあります"
            },
            {
                status:400
            }
        )
        }
    const categories = await prisma.category.create({
        data:result.data
    })
    return NextResponse.json(categories,{status:201})

    } catch(err){
        if(err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2002"
        ){
            return NextResponse.json({error:"このスラッグはすでに使われています"},{status:409})
        }
            console.error("カテゴリ登録エラー:", err)

        return NextResponse.json(
            { error: "カテゴリの登録に失敗しました" },
            { status: 500 }
        )

    }
}