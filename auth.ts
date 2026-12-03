
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma/prisma"


export const {handlers,auth,signIn,signOut} = NextAuth({
    session:{
        strategy:"jwt"
    },
    providers:[
        Credentials({
            credentials:{
                email:{},
                password:{}
            },
            async authorize(credentials) {
    const email = credentials?.email
    const password = credentials?.password

    if (
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return null
    }

try {
    const user = await prisma.user.findUnique({
        where: {
            email: email.trim().toLowerCase()
        }
    })

    if (!user) return null

    const isValid = await bcrypt.compare(
        password,
        user.passwordHash
    )

    if (!isValid) return null
    return {
        id: user.id,
        email: user.email,
        name: user.name
    }

} catch (error) {
    console.error("DB認証処理エラー:", error)
    return null
}
}
        })
    ]

})