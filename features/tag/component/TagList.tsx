import AddButton from "@/components/AddButton"
import Loading from "@/components/Loading"
import PageTitle from "@/components/PageTitle"
import EditCategories from "@/lib/categories/EditCategories"
import CreateTag from "@/lib/tags/CreateTag"
import EditTag from "@/lib/tags/EditTag"
import fetchTagList from "@/lib/tags/fetchTagList"
import { Categories } from "@/types/categoryTypes"
import { Tags } from "@/types/tagTypes"
import { TagFormValues, tagSchema } from "@/validation/tags/tagSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Alert, Box, Stack } from "@mui/material"
import { useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"
import useSWR from "swr"
import TagDialog from "./TagDialog"
import TagListField from "./TagListField"

const TagList = () => {
        const {
        data,
        error,
        isLoading,
        mutate
    } = useSWR<Tags[]>("tags/",fetchTagList)
    const [load,setLoad] = useState<boolean>(false)
    const [open,setOpen] = useState<boolean>(false)
    const [editId,setEditId] = useState<string|null>(null)
        const defaultValues:TagFormValues = {
            name:"",
            slug:""
        }
        const methods = useForm<TagFormValues>({
            mode:"onBlur",
            resolver:zodResolver(tagSchema),
            defaultValues:defaultValues
        })
        useEffect(() => {
            if(!editId){
                methods.reset(defaultValues)
            } else {
                const target = data?.find((item) => {
                    return item.id === editId
                })
                methods.reset({
                    name:target?.name,
                    slug:target?.slug
                })
            }
        },[editId,setEditId])
        const onSubmitCreate = async (data:TagFormValues) => {
            console.log(data)
            const postParam = {
                ...data,
                createdAt:new Date().toISOString(),
                updatedAt:new Date().toISOString()
            }
            const postParamEdit = {
                ...data,
                updatedAt:new Date().toISOString()
            }
            try {
                setLoad(true)
                if(editId){
                    await EditTag(postParamEdit,editId)
                } else {
                    await CreateTag(postParam)
                }
                await mutate()
                setOpen(false)
            } catch(err){
                console.error(err)
            } finally {
                setLoad(false)
                methods.reset()
            }

        }
    if(isLoading || load){
        return(
            <Loading />
        )
    }
    if(error){
        <Alert severity='error'>タグ一覧が取得できませんでした。</Alert>
    }
    if(!data){
        return(
            <Loading />
        )
    }
  return (
        <FormProvider {...methods}>
            <Box component={"form"} id="tag" onSubmit={methods.handleSubmit(onSubmitCreate)}>
                <Stack spacing={4}>
                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"space-between"
                }}>
                    <PageTitle title="タグ管理" subTitle="記事や制作実績に付与するタグを管理します" />
                    <AddButton name="新規登録" setEditId={setEditId} setOpen={setOpen}/>
                </Box>
                <TagListField setEditId={setEditId} setOpen={setOpen} mutate={mutate} tagList={data}/>
                </Stack>
                <TagDialog open={open} setOpen={setOpen} />
            </Box>
        </FormProvider>
  )
}

export default TagList