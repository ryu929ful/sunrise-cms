import { auth } from "@/auth"
import { prisma } from "@/lib/prisma/prisma"
import { NextResponse, connection } from "next/server"

export async function GET() {
    await connection()
    try {
        const session = await auth()

        if (!session?.user) {
            return NextResponse.json(
                { error: "認証が必要です" },
                { status: 401 }
            )
        }

        const technologies = await prisma.technology.findMany({
            select: {
                id: true,
                name: true
            },
            orderBy: {
                name: "asc"
            }
        })

        return NextResponse.json(technologies)

    } catch (error) {
        console.error("技術スタック取得エラー:", error)

        return NextResponse.json(
            { error: "技術スタックの取得に失敗しました" },
            { status: 500 }
        )
    }
}