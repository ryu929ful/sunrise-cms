import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { categorySchema } from "@/validation/categories/categoryTypes"
import { NextResponse } from "next/server"

type Context = {
    params:Promise<{id:string}>
}
export async function PATCH(request:Request,{params}:Context){
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        const {id} = await params
        const body = await request.json()
        const result = categorySchema.partial().safeParse(body)
        if(!result.success){
            return NextResponse.json({error:"入力に誤りがあります", details: result.error.flatten()},{status:400})
        }
        const data = result.data
    
        const categories = await prisma.category.update({
            where:{id},
            data:{
                name: data.name,
                slug: data.slug,
            }
        })
        return NextResponse.json(categories)
    } catch(err){
                if(err instanceof Prisma.PrismaClientKnownRequestError){
            if(err.code === "P2025"){
                return NextResponse.json(
                    {error:"カテゴリまたは関連データが存在しません"},{status:404}
                )
            }
            if(err.code === "P2002"){
                return NextResponse.json(
                    {error:"このスラッグはすでに使用されています"},
                    {status:409}
                )
            }
        }
        console.error("カテゴリ更新エラー",err)
        return NextResponse.json(
            {error:"カテゴリの更新に失敗しました"},
            {status:500}
        )
    }
}

export async function DELETE(_request:Request,{params}:Context){
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json({
                error:"承認が必要です"
            },{status:401})
        }
        const {id} = await params
        await prisma.category.delete({
            where:{id}
        })
        return NextResponse.json({message:"カテゴリを削除しました"})
    } catch(err){
        if(err instanceof Prisma.PrismaClientKnownRequestError
            && err.code === "P2025"
        ){
            return NextResponse.json({error:"カテゴリが存在しません"},{status:404})
        }
        console.error("カテゴリ削除エラー",err)
        return NextResponse.json(
            {error:"カテゴリの削除に失敗しました"},
            {status:500}
        )
    }
}