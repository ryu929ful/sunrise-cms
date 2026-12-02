import { auth } from "@/auth"
import { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/lib/prisma/prisma"
import { categorySchema } from "@/validation/categories/categoryTypes"
import { tagSchema } from "@/validation/tags/tagSchema"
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
        const result = tagSchema.partial().safeParse(body)
        if(!result.success){
            return NextResponse.json({error:"入力に誤りがあります", details: result.error.flatten()},{status:400})
        }
        const data = result.data
    
        const tags = await prisma.tag.update({
            where:{id},
            data:{
                name: data.name,
                slug: data.slug,
            }
        })
        return NextResponse.json(tags)
    } catch(err){
                if(err instanceof Prisma.PrismaClientKnownRequestError){
            if(err.code === "P2025"){
                return NextResponse.json(
                    {error:"タグまたは関連データが存在しません"},{status:404}
                )
            }
            if(err.code === "P2002"){
                return NextResponse.json(
                    {error:"このスラッグはすでに使用されています"},
                    {status:409}
                )
            }
        }
        console.error("タグ更新エラー",err)
        return NextResponse.json(
            {error:"タグの更新に失敗しました"},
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
        await prisma.tag.delete({
            where:{id}
        })
        return NextResponse.json({message:"タグを削除しました"})
    } catch(err){
        if(err instanceof Prisma.PrismaClientKnownRequestError
            && err.code === "P2025"
        ){
            return NextResponse.json({error:"タグが存在しません"},{status:404})
        }
        console.error("タグ削除エラー",err)
        return NextResponse.json(
            {error:"タグの削除に失敗しました"},
            {status:500}
        )
    }
}