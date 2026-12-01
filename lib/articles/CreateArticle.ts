import { Articles } from "@/types/articleTypes"

export type ArticleInput = Pick<
    Articles,
    | "title"
    | "slug"
    | "description"
    | "content"
    | "status"
    | "categoryIds"
    | "tagIds"
    | "thumbnailId"
    | "publishedAt"
>

const CreateArticle = async (data:ArticleInput) => {
    const response = await fetch("/api/test-articles",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            ...data,
            publishedAt: data.publishedAt
            ? new Date(data.publishedAt).toISOString()
            : null
        })
    })
     const result = await response.json()
     console.log("POSTステータス:", response.status)
console.log("バリデーションエラー:", result.details?.fieldErrors)
console.log("送信データ:", data)
    if(!response.ok){
        throw new Error("記事の投稿に失敗しました。")
    }
}

export default CreateArticle