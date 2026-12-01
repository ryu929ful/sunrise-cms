"use client"
import Loading from '@/components/Loading'
import LoginForm from '@/features/login/LoginForm'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const LoginPage = () => {
  const {data: session,status} = useSession()
  console.log("認証状態:", status)
console.log("セッションあり:", !!session)
  const router = useRouter()

  useEffect(() => {
    if(status === "authenticated"){
      router.replace("/admin")
    }
  },[status,router])
  if(status === "loading"){
    return <Loading />
  }
  if(status === "authenticated"){
    return <Loading />
  }
  return <LoginForm />
}

export default LoginPage