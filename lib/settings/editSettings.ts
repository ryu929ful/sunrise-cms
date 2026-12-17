
import { SiteSettingFormValues } from '@/validation/settings/siteSettingSchema'

const editSettings = async (data:SiteSettingFormValues) => {
    const response = await fetch(`/api/settings/edit`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
    if(!response.ok){
        throw new Error("設定情報の更新に失敗しました")
    }
}

export default editSettings