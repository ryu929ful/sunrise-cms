"use client"
import { signOut } from "next-auth/react"
import { Button } from "@mui/material"
import LogoutIcon from "@mui/icons-material/Logout"
const LogoutButton = () => {
    const handleLogOut = async () => {
        const ok = window.confirm("ログアウトを実行しようとしています")
        if(ok){
            await signOut({
                callbackUrl:"/login"
            })
        }
    }
  return (
    <Button
    size="medium"
    variant="outlined"
    startIcon={<LogoutIcon />}
    onClick={handleLogOut}
    sx={{fontSize:"11px"}}
    >
        ログアウト
    </Button>
  )
}

export default LogoutButton