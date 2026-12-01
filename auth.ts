import z from "zod";
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

const loginSchema = z.object({
    email:z.email(),
    password:z.string().min(1)
})

export const {handlers,auth,signIn,signOut} = NextAuth({
    pages:{
        signIn:"/login"
    },
    session:{
        strategy:"jwt"
    },
    providers:[
        Credentials({
            async authorize(credentials) {
    const result = loginSchema.safeParse(credentials)

    console.log("入力値の検証:", result.success)

    if (!result.success) return null

    const adminEmail = process.env.ADMIN_EMAIL
    const passwordHash = process.env.ADMIN_PASSWORD_HASH

    console.log("管理者メール設定:", !!adminEmail)
    console.log("ハッシュ設定:", !!passwordHash)

    if (!adminEmail || !passwordHash) return null

    const isEmailValid = result.data.email === adminEmail
    console.log(
    "環境変数のハッシュと一致:",
    await bcrypt.compare(
        result.data.password,
        process.env.ADMIN_PASSWORD_HASH ?? ""
    )
)
    const isPasswordValid = await bcrypt.compare(
        result.data.password,
        passwordHash
    )

    console.log("メール一致:", isEmailValid)
    console.log("パスワード一致:", isPasswordValid)

    if (!isEmailValid || !isPasswordValid) return null

    return {
        id: "admin",
        name: "管理者",
        email: adminEmail,
    }
}
        })
    ]

})