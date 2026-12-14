import Loading from '@/components/Loading'
import DeleteTag from '@/lib/tags/DeleteTag'
import { Tags } from '@/types/tagTypes'
import { Box, IconButton, InputAdornment, Pagination, Paper, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { KeyedMutator } from 'swr'
import SearchIcon from "@mui/icons-material/Search";
import Edit from '@mui/icons-material/Edit';
import Delete from '@mui/icons-material/Delete';

type Props = {
    setEditId:React.Dispatch<React.SetStateAction<string | null>>,
    tagList:Tags[],
    mutate:KeyedMutator<Tags[]>,
    setOpen:React.Dispatch<React.SetStateAction<boolean>>,
}
const TagListField = ({setEditId,setOpen,tagList,mutate}:Props) => {
        const [titleKey,setTitleKey] = useState<string>("")
    const filteredTagList = tagList.filter((item) => {
    return item.name.includes(titleKey)
    })
    const [page,setPage] = useState<number>(1)
    const ITEM_PER_PAGE = 10
    const pageCount = Math.ceil(
        filteredTagList.length / ITEM_PER_PAGE
    )
    const currentPage = Math.min(
        page,
        Math.max(pageCount,1)
    )
    const pagenationedTagList = filteredTagList.slice(
        (currentPage - 1) * ITEM_PER_PAGE,
        currentPage * ITEM_PER_PAGE
    )
    const handleEdit = (id:string) => {
        setOpen(true)
        setEditId(id)
    }
    const [load,setLoad] = useState<boolean>(false)
    const deleteTag = async (id:string) => {
    const ok = window.confirm("タグを削除しますか？")
    if(ok){
    try{
        setLoad(true)
        await DeleteTag(id)
        await mutate()
        
    } catch(err){
        console.error(err)
    } finally {
        setLoad(false)
    }
    }
  }
  console.log(filteredTagList)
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

            }}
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
                        pagenationedTagList.map((item) => (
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
                                <IconButton onClick={() => deleteTag(item.id)} color='error'>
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
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 3,
            }}
            >
            <Typography variant="body2" color="text.secondary">
                全 {filteredTagList.length} 件中{" "}
                {filteredTagList.length === 0
                ? 0
                : (currentPage - 1) * ITEM_PER_PAGE + 1}
                〜
                {Math.min(
                currentPage * ITEM_PER_PAGE,
                filteredTagList.length
                )}
                件を表示
            </Typography>

            {pageCount > 1 && (
                <Pagination
                count={pageCount}
                page={currentPage}
                onChange={(_, value) => setPage(value)}
                color="primary"
                shape="rounded"
                />
            )}
            </Box>
    </Paper>
  )
}

export default TagListField