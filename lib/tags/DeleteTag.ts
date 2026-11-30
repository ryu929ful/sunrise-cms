
const DeleteTag = async (id:string) => {
    const response = await fetch(`http://localhost:2004/tags/${id}`,{
        method:"DELETE"
    })
    await new Promise((resolve) => setTimeout(resolve,500))
    if(!response.ok){
        throw new Error("タグの削除に失敗しました。")
    }

}

export default DeleteTag