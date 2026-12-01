"use client"
import { useSession } from "next-auth/react"
import { Avatar, Box, Stack, Typography } from "@mui/material"

const UserProfile = () => {
    const {data:session,status} = useSession()
    if(status !== "authenticated") return null
  return (
    <Stack direction={"row"} spacing={1.5} sx={{alignItems:"center"}}>
        <Avatar sx={{ bgcolor: "#4354DC" }}>
            {session.user?.name?.charAt(0) ?? "U"}
        </Avatar>
        <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
            {session.user?.name ?? "ユーザー"}
        </Typography>
        <Typography sx={{ fontSize: 12, color: "#66738F" }}>
            {session.user?.email}
        </Typography>
        </Box>
    </Stack>
  )
}

export default UserProfile