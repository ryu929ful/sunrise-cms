
import { WorksFormValues } from '@/validation/works/WorksSchema';
type EditWorksParams = WorksFormValues & {
    updatedAt: string;
};

const EditWorks =　async (id: string,data: EditWorksParams) => {
    console.log("更新データ",data)
    const response = await fetch(`/api/works/${id}`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
    await new Promise((resolve) => setTimeout(resolve,500))
    if(!response.ok){
          // APIから返されたレスポンスを確認
  const result = await response.json().catch(() => null);

  console.log("更新APIのステータス:", response.status);
  console.log("更新APIのレスポンス:", result);
        throw new Error("制作実績の更新に失敗しました")
    }
}

export default EditWorks