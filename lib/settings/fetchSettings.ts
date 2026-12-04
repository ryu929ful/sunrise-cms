
const fetchSettings = async () => {
    const response = await fetch("/api/settings")
    if(!response.ok){
        throw new Error("設定情報の取得に失敗しました")
    }
    const data = await response.json()
    return data
}

export default fetchSettings