import { auth } from "@/auth"
import { prisma } from "@/lib/prisma/prisma"
import { spabaseAdmin } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

const BUCKET = "media"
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
    try{
        const session = await auth()
        if(!session?.user){
            return NextResponse.json(
                {error:"承認が必要です"},
                {status:401}
            )
        }
        // FormData取得
        const formData = await request.formData()
        const file = formData.get("file")
    
        if(!(file instanceof File)){
            return NextResponse.json(
                {error:"画像ファイルが必要です"},
                {status:400}
            )
        }
         // ファイル検証
         const extension = allowedTypes[file.type]

         if(!extension){
            return NextResponse.json(
                {error:"対応していないファイル形式です"},
                {status:400}
            )
         }
         if(file.size === 0 || file.size > MAX_FILE_SIZE){
            return NextResponse.json(
                {error:"画像サイズは5MB以下にしてください"},
                {status:400}
            )
         }
         //  重複しないファイル名を生成
        const storagePath = `uploads/${crypto.randomUUID()}.${extension}`

        // Supabase Storageにアップロード
        const buffer = new Uint8Array(await file.arrayBuffer())
        const {error} = await spabaseAdmin.storage.from(BUCKET).upload(storagePath,buffer,{
            contentType:file.type,
            upsert:false
        })
        if(error){
            console.error("strageアップロードエラー",error)
            return NextResponse.json(
                {error:"画像のアップロードに失敗しました"},
                {status:500}
            )
        }
        // 公開URL取得
        const {data:urlData} = spabaseAdmin.storage.from(BUCKET).getPublicUrl(storagePath)

        // PrismaでDB登録
        try{
            const media = await prisma.media.create({
                data:{
                    fileName:file.name,
                    url:urlData.publicUrl,
                    storagePath,
                    mimeType:file.type,
                    size:file.size
                }
            })
            return NextResponse.json(media,{
                status:201
            })

        } catch(err){
            const {error} = await spabaseAdmin.storage.from(BUCKET).remove([storagePath])
            if(error){
                console.error("画像の後かたずけに失敗",error)
            }
            throw err

        }

    } catch(error){
        console.error("メディアの登録エラー",error)
        return NextResponse.json(
            {error:"メディアの登録に失敗しました"},
            {status:500}
        )

    }

}