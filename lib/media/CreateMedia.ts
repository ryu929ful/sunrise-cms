import { MediaFormValues } from '@/validation/media/MediaSchema'

const CreateMedia = async (media:MediaFormValues) => {
  const formData = new FormData()
  formData.append("file",media.file)
  const response = await fetch("/api/media",{
    method:"POST",
    body:formData
  })
  await new Promise((resolve) => setTimeout(resolve,500))
  if(!response.ok){
    throw new Error("メディアアップロードに失敗しました")
  }
}

export default CreateMedia