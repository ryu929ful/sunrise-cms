import { auth } from "@/auth"
import { prisma } from "@/lib/prisma/prisma"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { error } from "console"
import { NextResponse } from "next/server"

export const runtime = "nodejs"
const BUKET = "media"
const MAX_FILE_SIZE = 5 * 1024 * 1024

const allowedTypes: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif"
}

export async function GET(){
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json({error:"承認が必要です"},{status:401})
        }
        const media = await prisma.media.findMany({
            orderBy:{
                createdAt:"desc"
            }
        })
        return NextResponse.json(media)
    } catch(err){
        console.error(err)

        return NextResponse.json(
            {error:"画像の取得に失敗しました"},
            {status:500}
        )

    }
}

export async function POST(request:Request){
    const session = await auth()
    if(!session?.user){
        return NextResponse.json(
            {error:"承認が必要です"},
            {status:401}
        )
    }

}