import { auth } from "@/auth"
import { prisma } from "@/lib/prisma/prisma"
import { spabaseAdmin } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

type Context = {
    params:Promise<{id:string}>
}

export async function DELETE(request:Request,{params}:Context){
    try{
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json(
                { error: "認証が必要です" },
                { status: 401 }
            )
        }
        const {id} = await params
        const media = await prisma.media.findUnique({
            where:{id}
        })
        if (!media) {
            return NextResponse.json(
                { error: "画像が見つかりません" },
                { status: 404 }
            )
        }
        const [articleCount,worksCount] = await Promise.all([
            prisma.article.count({
                where:{thumbnailId:id}
            }),
            prisma.work.count({
                where:{thumbnailId:id}
            })
        ])
        if(articleCount > 0 || worksCount > 0){
            return NextResponse.json(
                {error:"使用中の画像は削除できません"},
                {status:409}
            )
        }
        // storageから対象画像を削除
        const {error} = await spabaseAdmin.storage.from("media").remove([media.storagePath])
        if(error){
            console.error("storage削除エラー",error)
            return NextResponse.json(
                { error: "画像ファイルの削除に失敗しました" },
                { status: 500 }
            )
        }
        // DBから対象画像を削除
        await prisma.media.delete({
            where:{id}
        })

        return NextResponse.json({message:"画像を削除しました"})

    } catch(err){
        console.error("画像の削除に失敗しました",err)
        return NextResponse.json(
            { error: "画像の削除に失敗しました" },
            { status: 500 }
        )
    }

}