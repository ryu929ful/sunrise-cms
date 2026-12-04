import { SiteSettingFormValues } from '@/validation/settings/siteSettingSchema'

const editSettings = async (data:SiteSettingFormValues) => {
    const response = await fetch("/api/settings",{
        method:"PATCH",
        headers:{
            "Content-Types":"application/json"
        },
        body:JSON.stringify(data)
    })
    await new Promise((resolve) => setTimeout(resolve,500))
    if(!response.ok){
        throw new Error("設定情報の更新に失敗しました")
    }
}

export default editSettings