import { useState } from "react"
import { signIn } from "next-auth/react"
import {
    Alert,
    Box,
    Button,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material"

const LoginForm = () => {
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")
  const [isLoading,setIsLoading] = useState(false)

  const handleSubmit = async (
    e:React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const result = await signIn("credentials",{
        email,
        password,
        redirect:false,
        callbackUrl:"/admin"
      })
      console.log("ログイン結果:", result)
      if(result.error){
        setError("メールアドレスまたはパスワードが違います")
        return
      }
      window.location.assign("/admin")
      // pssword:"passwordcms"

    }catch {
      setError("ログインに失敗しました")

    } finally {
      setIsLoading(false)

    }

  }
  return (
           <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#F5F7FC",
                p: 2,
            }}
        >
            <Paper sx={{ p: 4, width: "100%", maxWidth: 420 }}>
                <Stack
                    component="form"
                    spacing={3}
                    onSubmit={handleSubmit}
                >
                    <Typography variant="h5" sx={{fontWeight:700}}>
                        Sunrise CMS
                    </Typography>

                    <Typography color="text.secondary">
                        管理画面にログイン
                    </Typography>

                    {error && (
                        <Alert severity="error">{error}</Alert>
                    )}

                    <TextField
                        label="メールアドレス"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        fullWidth
                    />

                    <TextField
                        label="パスワード"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        fullWidth
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isLoading}
                        fullWidth
                    >
                        {isLoading ? "ログイン中..." : "ログイン"}
                    </Button>
                </Stack>
            </Paper>
        </Box>
  )
}

export default LoginForm