import { TagFormValues } from "@/validation/tags/tagSchema"

type TagInputEdit = TagFormValues & {
    updatedAt:string
}

const EditTag = async (data:TagInputEdit,id:string) => {
    const response = await fetch(`http://localhost:2004/tags/${id}`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
    await new Promise((resolve) => setTimeout(resolve,500))
    if(!response.ok){
        throw new Error("タグの更新に失敗しました。")
    }

}

export default EditTag