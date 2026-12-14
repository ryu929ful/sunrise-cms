import Loading from '@/components/Loading'
import fetchCategoryList from '@/lib/categories/fetchCategoryList'
import { Alert, Box, Stack } from '@mui/material'
import { useEffect, useState } from 'react'
import useSWR from 'swr'
import CategoryListField from './CategoryListField'
import PageTitle from '@/components/PageTitle'
import AddButton from '@/components/AddButton'
import CategoryDialog from './CategoryDialog'
import { CategoryFormValues, categorySchema } from '@/validation/categories/categoryTypes'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import CreateCategories from '@/lib/categories/CreateCategories'
import { Categories } from '@/types/categoryTypes'
import EditCategories from '@/lib/categories/EditCategories'

const defaultValues:CategoryFormValues = {
    name:"",
    slug:""
}
const CategoryList = () => {
    const {
        data,
        error,
        isLoading,
        mutate
    } = useSWR<Categories[]>("category/",fetchCategoryList)
    const [load,setLoad] = useState<boolean>(false)
    const [open,setOpen] = useState<boolean>(false)
    const [editId,setEditId] = useState<string|null>(null)
        const methods = useForm<CategoryFormValues>({
            mode:"onBlur",
            resolver:zodResolver(categorySchema),
            defaultValues:defaultValues
        })
        const {reset} = methods
        useEffect(() => {
            if(!editId){
                reset(defaultValues)
            } else {
                const target = data?.find((item) => {
                    return item.id === editId
                })
                reset({
                    name:target?.name,
                    slug:target?.slug
                })
            }
        },[editId,reset,data])
        const onSubmitCreate = async (data:CategoryFormValues) => {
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
                    await EditCategories(postParamEdit,editId)
                } else {
                    await CreateCategories(postParam)
                }

                await mutate()
                
                setOpen(false)
                setEditId(null)
                reset(defaultValues)
            } catch(err){
                console.error(err)
            } finally {
                setLoad(false)
            }

        }
    if(isLoading || load){
        return(
            <Loading />
        )
    }
    if(error){
        <Alert severity='error'>カテゴリ一覧が取得できませんでした。</Alert>
    }
    if(!data){
        return(
            <Loading />
        )
    }
  return (
        <FormProvider {...methods}>
            <Box component={"form"} id="category" onSubmit={methods.handleSubmit(onSubmitCreate)}>
                <Stack spacing={4}>
                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"space-between"
                }}>
                    <PageTitle title="カテゴリ管理" subTitle="記事や制作実績に付与するを管理します" />
                    <AddButton name="新規登録" setEditId={setEditId} setOpen={setOpen}/>
                </Box>
                <CategoryListField setEditId={setEditId} setOpen={setOpen} mutate={mutate} categoryList={data}/>
                </Stack>
                <CategoryDialog open={open} setOpen={setOpen} />
            </Box>
        </FormProvider>
  )
}

export default CategoryList