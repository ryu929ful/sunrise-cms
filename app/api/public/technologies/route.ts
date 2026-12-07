
import { NextResponse } from "next/server";
import {prisma} from "@/lib/prisma/prisma";

export async function GET() {
  try {
    const technologies = await prisma.technology.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(technologies);
  } catch (error) {
    console.error("Technology取得エラー:", error);

    return NextResponse.json(
      { message: "技術一覧の取得に失敗しました" },
      { status: 500 }
    );
  }
}
