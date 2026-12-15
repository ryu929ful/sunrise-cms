import { Box, IconButton, InputAdornment,MenuItem, Pagination, Paper, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import SearchIcon from "@mui/icons-material/Search";
import type {  Works} from '@/types/worksTypes';
import { Technologies } from '@/types/technologyTypes';
import Edit from '@mui/icons-material/Edit';
import Delete from '@mui/icons-material/Delete';
import DeleteWorks from '@/lib/works/DeleteWorks';
import { KeyedMutator } from 'swr';
import { useRouter } from 'next/navigation';
import { status } from '@/lib/status/status';
import Loading from '@/components/Loading';
type Props = {
    technologyList:Technologies[],
    worksList:Works[],
    mutate:KeyedMutator<Works[]>
}
const WorkListField = ({technologyList,worksList,mutate}:Props) => {
    const [page,setPage] = useState<number>(1)
    const ITEMS_PER_PAGE = 10
    const [titleKey,setTitleKey] = useState<string>("")
    const [statusKey,setStatusKey] = useState<string>("")
    const [techKey,setTechKey] = useState<string>("")
    const [load,setLoad] = useState<boolean>(false)

    const deleteWorks = async (id:string) => {
        const ok = window.confirm("制作実績を削除しますか？")
        if(ok){
            try {
                setLoad(true)
                await DeleteWorks(id)
                await mutate()
            } catch (err){
                console.error(err)
            }finally{
                setLoad(false)
            }
        }
    }

    const filterdWorksList = worksList.filter((item) => {
        const title = !titleKey || item.title.includes(titleKey)
        const status = !statusKey || statusKey === item.status
        const technology = !techKey || item.technologyIds.some((t:string) => {
            return t === techKey
        })
        return title && status && technology
    })
    const pageCount = Math.ceil(
        filterdWorksList.length / ITEMS_PER_PAGE
    )
    const currentPage = Math.min(page,Math.max(pageCount,1))

    const paginatedWorksList = filterdWorksList.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );
    const router = useRouter()
    if(load){
        return (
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
            onChange={(e) => setTitleKey(e.target.value)}
            sx={{
                width:400,
                borderRadius:3,
                bgcolor:"#F5F7FC",
                    "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                },
            }}
            />
            <TextField
            select
            value={statusKey}
            onChange={(e) => setStatusKey(e.target.value)}
            label="ステータス"
            sx={{
                width:260,
                borderRadius:3,
                bgcolor:"#F5F7FC",
                    "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                },
            }}
            >
                <MenuItem value="">すべてのステータス</MenuItem>
                <MenuItem value="published">公開済み</MenuItem>
                <MenuItem value="draft">非公開</MenuItem>
            </TextField>
            <TextField
            select
            value={techKey}
            onChange={(e) => setTechKey(e.target.value)}
            label="技術"
            sx={{
                width:260,
                borderRadius:3,
                bgcolor:"#F5F7FC",
                    "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                },
            }}
            >
                <MenuItem value="">すべての技術</MenuItem>
                {
                    technologyList.map((item) => (
                        <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
                    ))
                }
            </TextField>
        </Box>
        <Table　sx={{
            mt:4
        }}>
            <TableHead>
                <TableRow>
                    <TableCell sx={{
                        whiteSpace:"nowrap"
                    }}>タイトル</TableCell>
                    <TableCell sx={{
                        whiteSpace:"nowrap"
                    }}>技術スタック</TableCell>
                    <TableCell sx={{
                        whiteSpace:"nowrap"
                    }}>ステータス</TableCell>
                    <TableCell sx={{
                        whiteSpace:"nowrap"
                    }}>更新日</TableCell>
                    <TableCell sx={{
                        whiteSpace:"nowrap"
                    }}>操作</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                    {
                        paginatedWorksList.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell>{item.title}</TableCell>
                            <TableCell>
                                <Box sx={{
                                    display:"flex",
                                    alignItems:"center",
                                    justifyContent:"left",
                                    gap:"2px",
                                    flexWrap:"wrap"
                                }}>
                                {
                                item.technologyIds.map((t,i) => {
                                const tName = technologyList.find((tname) => {
                                    return tname.id === t
                                })?.name

                                return <Typography color='secondary' sx={{fontSize:"12px"}} key={t}>{tName} {i !== item.technologyIds.length - 1 && ("/")} </Typography>
                            })
                            }
                            </Box>
                            </TableCell>
                            <TableCell>{status.find((s) => {
                                return s.code === item.status
                            })?.label}</TableCell>
                            <TableCell>{item.updatedAt ? new Date(item.updatedAt).toLocaleDateString("ja-JP") : new Date(item.createdAt).toLocaleDateString("ja-JP")}</TableCell>
                            <TableCell>
                                <IconButton
                                onClick={() => router.push(`works/edit?id=${item.id}`)}
                                color='primary'>
                                    <Edit />
                                </IconButton>
                                <IconButton onClick={() => deleteWorks(item.id)} color='error'>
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
                全 {filterdWorksList.length} 件中{" "}
                {filterdWorksList.length === 0
                ? 0
                : (currentPage - 1) * ITEMS_PER_PAGE + 1}
                〜
                {Math.min(
                currentPage * ITEMS_PER_PAGE,
                filterdWorksList.length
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

export default WorkListField