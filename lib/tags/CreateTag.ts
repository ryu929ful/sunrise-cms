import { Tags } from "@/types/tagTypes"

type TagInput = Omit<Tags,"id">

const CreateTag = async (data:TagInput) => {
  const response = await fetch("/api/tags",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(data)
  }
)
await new Promise((resolve) => setTimeout(resolve,500))
if(!response.ok){
  throw new Error("カテゴリタグの投稿に失敗しました。")
}
}

export default CreateTag