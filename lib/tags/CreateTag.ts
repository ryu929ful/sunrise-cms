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
          if (response.status === 409) {
            throw new Error(
                "同じタグ名またはスラッグが既に登録されています。"
            );
        }
  throw new Error("カテゴリタグの投稿に失敗しました。")
}
}

export default CreateTag