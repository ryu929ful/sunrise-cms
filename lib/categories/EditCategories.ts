import { CategoryFormValues } from "@/validation/categories/categoryTypes"

type CategoryInputEdit = CategoryFormValues & {
    updatedAt:string
}
const EditCategories = async (data:CategoryInputEdit,id:string) => {
    const response = await fetch(`http://localhost:2004/categories/${id}`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
    await new Promise((resolve) => setTimeout(resolve,500))
    if(!response.ok){
        throw new Error("カテゴリの更新に失敗しました。")
    }

}

export default EditCategories