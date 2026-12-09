import { auth  } from "@/auth"
import { NextResponse } from "next/server"

export const proxy = auth((req) => {
    if(!req.auth){
        return NextResponse.redirect(
            new URL("/login",req.nextUrl.origin)
        )
    }
    return NextResponse.next()
})
export const config = {
    matcher:["/admin/:path*"]
}