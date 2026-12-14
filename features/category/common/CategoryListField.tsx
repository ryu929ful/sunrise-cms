import { Categories } from '@/types/categoryTypes'
import { Box, Pagination,IconButton, InputAdornment, Paper, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { KeyedMutator } from 'swr'
import SearchIcon from "@mui/icons-material/Search";
import Edit from '@mui/icons-material/Edit';
import Delete from '@mui/icons-material/Delete';
import DeleteCategory from '@/lib/categories/DeleteCategory';
import Loading from '@/components/Loading';
type Props = {
    setEditId:React.Dispatch<React.SetStateAction<string | null>>,
    categoryList:Categories[],
    mutate:KeyedMutator<Categories[]>,
    setOpen:React.Dispatch<React.SetStateAction<boolean>>,
}
const CategoryListField = ({setEditId,setOpen,categoryList,mutate}:Props) => {
    const [titleKey,setTitleKey] = useState<string>("")
    const filteredCategoryList = categoryList.filter((item) => {
        return item.name.includes(titleKey)
    })
    const [page,setPage] = useState<number>(1);
    const ITEM_PER_PAGE = 10
    const pageCount = Math.ceil(
        filteredCategoryList.length / ITEM_PER_PAGE
    )
    const currentPage = Math.min(
        page,
        Math.max(pageCount,1)
    )
    const pagenationedCategoryList = filteredCategoryList.slice(
        (currentPage - 1) * ITEM_PER_PAGE,
        currentPage * ITEM_PER_PAGE
    )
        const handleEdit = (id:string) => {
        setOpen(true)
        setEditId(id)
    }
    const [load,setLoad] = useState<boolean>(false)
    const deleteCategory = async (id:string) => {
    const ok = window.confirm("カテゴリを削除しますか？")
    if(ok){
    try{
        setLoad(true)
        await DeleteCategory(id)
        await mutate()
        
    } catch(err){
        console.error(err)
    } finally {
        setLoad(false)
    }
    }
  }
  console.log(filteredCategoryList)
  if(load){
    return(
      <Loading />
    )
  }
  return (
    <Paper elevation={1} sx={{p:3}}>
        <Box sx={{
            display:"flex",
            alignItems:"center",
            justifyContent:"left",
            gap:"20px"
        }}>
            <TextField
            slotProps={{
                input: {
                    startAdornment: (
                    <InputAdornment position="start">
                        <SearchIcon />
                    </InputAdornment>
                    ),
                },
            }}
            variant='outlined'
            value={titleKey}
            placeholder='タイトルで検索...'
            onChange={(e) => {
                setPage(1)
                setTitleKey(e.target.value)
            }
            }
            sx={{
                width:400,
                borderRadius:3,
                bgcolor:"#F5F7FC",
                    "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                },
            }}
            />
        </Box>
        <Table sx={{
            mt:4
        }}>
            <TableHead>
                <TableRow>
                    <TableCell>名前</TableCell>
                    <TableCell>スラッグ</TableCell>
                    <TableCell>更新日</TableCell>
                    <TableCell>操作</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                    {
                        pagenationedCategoryList.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>{item.slug}</TableCell>
                            <TableCell>{item.updatedAt ? new Date(item.updatedAt).toLocaleDateString("ja-JP") : new Date(item.createdAt).toLocaleDateString("ja-JP")}</TableCell>
                            <TableCell>
                                <IconButton
                                onClick={() => handleEdit(item.id)}
                                color='primary'>
                                    <Edit />
                                </IconButton>
                                <IconButton onClick={() => deleteCategory(item.id)} color='error'>
                                    <Delete />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                        ))
                    }
            </TableBody>
        </Table>
        <Box
        sx={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            mt:3
        }}
        >
            <Typography color="text.secondary" variant='body2'>
                全{filteredCategoryList.length}件中
                {
                    filteredCategoryList.length === 0?0:(currentPage - 1) * ITEM_PER_PAGE + 1
                } ～
                {
                    Math.min(
                        currentPage * ITEM_PER_PAGE,
                        filteredCategoryList.length
                    )
                }
                件を表示
            </Typography>
            {
                pageCount > 1 && (
                    <Pagination
                    count={pageCount}
                    page={currentPage}
                    onChange={(_,value) => setPage(value)}
                    color="primary"
                shape="rounded"
                    />
                )
            }

        </Box>
    </Paper>
  )
}

export default CategoryListField