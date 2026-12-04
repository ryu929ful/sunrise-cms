import { SiteSettingFormValues } from '@/validation/settings/siteSettingSchema'
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { Controller, useFormContext } from 'react-hook-form'
import type { Session } from "next-auth"
import EditIcon from '@mui/icons-material/Edit';
type Props = {
    session:Session
}
const SettingsFormField = ({session}:Props) => {
    console.log("セッション名",session)
    const userName = session.user?.name as string
    const userEmail = session.user?.email as string
    const {control,formState:{errors}} = useFormContext<SiteSettingFormValues>()
  return (
            <Stack direction={"row"} spacing={3}>
        <Paper sx={{
            p:3,
            flex:1
        }}>
            <Typography 
            variant='h6' 
            sx={{
                fontWeight:700,
                mb:3
            }}
            >
                サイト情報
            </Typography>
            <Stack spacing={3}>
                <Controller
                name='siteName'
                control={control}
                render={({field}) => (
                    <Box>
                        <Typography sx={{
                            fontWeight:700,
                            mb:1
                        }}>サイト名</Typography>
                        <TextField
                        {...field}
                        fullWidth
                        placeholder='Sunrise Portfolio'
                        error={!!errors.siteName}
                        helperText={errors.siteName?.message}
                        />
                    </Box>
                )}
                />
                <Controller
                name='siteDescription'
                control={control}
                render={({field}) => (
                    <Box>
                        <Typography sx={{
                            fontWeight:700,
                            mb:1
                        }}>
                            サイトの説明
                        </Typography>
                        <TextField
                        {...field}
                        fullWidth
                        rows={3}
                        multiline
                        placeholder='フロントエンドエンジニアの制作実績・技術ブログ'
                        error={!!errors.siteDescription}
                        helperText={errors.siteDescription?.message}
                        />
                    </Box>
                )}
                />
                <Controller
                name='siteUrl'
                control={control}
                render={({field}) => (
                    <Box>
                        <Typography sx={{
                            fontWeight:700,
                            mb:1
                        }}>サイトURL</Typography>
                        <TextField
                        {...field}
                        fullWidth
                        placeholder='https://example.com'
                        error={!!errors.siteUrl}
                        helperText={errors.siteName?.message}
                        />
                    </Box>
                )}
                />
                <Button
                type='submit'
                startIcon={<EditIcon />}
                sx={{
                    background:"#4354DC"
                }}
                variant='contained'
                size='medium'
                >
                    変更を保存

                </Button>
            </Stack>
        </Paper>
        <Paper sx={{
            flex:.5,
            p:3
        }}>
            <Typography
            variant='h6' 
            sx={{
                fontWeight:700,
                mb:3
            }}
            >
                アカウント情報
            </Typography>
                <Stack spacing={3}>
                    <Box>
                    <Typography sx={{
                        fontWeight:700,
                        mb:1
                    }}>ユーザー名</Typography>
                    <TextField
                    disabled
                    fullWidth
                    value={userName}
                    />
                    </Box>
                    <Box>
                    <Typography sx={{
                        fontWeight:700,
                        mb:1
                    }}>メールアドレス</Typography>
                    <TextField
                    disabled
                    fullWidth
                    value={userEmail}
                    />
                    </Box>
                </Stack>
        </Paper>

        </Stack>
  )
}

export default SettingsFormField