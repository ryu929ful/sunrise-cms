import PageTitle from '@/components/PageTitle'
import { Alert, Box,Stack } from '@mui/material'
import SettingsFormField from './SettingsFormField'
import { FormProvider, useForm } from 'react-hook-form'
import { SiteSettingFormValues, siteSettingSchema } from '@/validation/settings/siteSettingSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSession } from 'next-auth/react'
import Loading from '@/components/Loading'
import useSWR from 'swr'
import fetchSettings from '@/lib/settings/fetchSettings'
import { useEffect, useState } from 'react'
import editSettings from '@/lib/settings/editSettings'
import Notice from '@/components/Notice'

const Settings = () => {
    const [notice, setNotice] = useState({
    open: false,
    message: "",
    status: "success" as "success" | "error" | "warning" | "info",
    });
    const [load,setLoad] = useState<boolean>(false)
    const {data:session} = useSession()
    const {
        data:settingList,
        isLoading:settingLoading,
        error:settingError,
        mutate
    } = useSWR<SiteSettingFormValues>({
        "settings/":fetchSettings
    })
    const defaultValues:SiteSettingFormValues = {
        siteName:"",
        siteDescription:"",
        siteUrl:""
    }
    const methods = useForm<SiteSettingFormValues>({
        mode:"onBlur",
        resolver:zodResolver(siteSettingSchema),
        defaultValues
    })
    const {reset} = methods
    const onSubmit = async (data:SiteSettingFormValues) => {
        console.log("設定を編集")
        try{
            setLoad(true)
            await editSettings(data)
            await mutate()
            reset()
            setNotice({
                open:true,
                message:"設定情報の更新に成功しました",
                status:"success"
            })
        } catch(err){
            setNotice({
                open:true,
                message:"設定情報の更新に失敗しました",
                status:"error"
            })
            console.error("設定情報の更新に失敗しました",err)
        } finally{
            setLoad(false)

        }
    }
    useEffect(() => {
        if(settingList){
            reset({
                siteName:settingList.siteName,
                siteDescription:settingList.siteDescription,
                siteUrl:settingList.siteUrl
            })
        }
    },[reset,settingList])
    if(settingLoading || load){
        return (
            <Loading />
        )
    }
    if(!session){
        return(
            <Loading />
        )
    }
    if(settingError){
        return(
            <Alert severity='error'>設定情報の読み込みに失敗しました</Alert>
        )
    }
    if(session){
        return (
        <FormProvider {...methods}>
            <Box
            component={"form"}
            onSubmit={methods.handleSubmit(onSubmit)}
            sx={{
                p:3
            }}>
            <Stack spacing={4}>
                <PageTitle title="設定" subTitle="サイト全体の基本情報と公開設定を管理します。" />
                <SettingsFormField session={session}/>
            </Stack>
            </Box>
                <Notice
                open={notice.open}
                setOpen={(open) =>
                setNotice((prev) => ({
                    ...prev,
                    open: typeof open === "function" ? open(prev.open) : open,
                }))
                }
                message={notice.message}
                status={notice.status}
                />
        </FormProvider>
    )
    }
}

export default Settings