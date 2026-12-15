import { status } from '@/lib/status/status';
import { Articles } from '@/types/articleTypes'
import { Categories } from '@/types/categoryTypes'
import { Tags } from '@/types/tagTypes'
import SearchIcon from "@mui/icons-material/Search";
import { Box,Pagination,IconButton, InputAdornment,MenuItem, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { useRouter } from 'next/navigation';
import { useState } from 'react'
import Edit from '@mui/icons-material/Edit';
import Delete from '@mui/icons-material/Delete';
import DeleteArticles from '@/lib/articles/DeleteArticles';
import { KeyedMutator } from 'swr';
import Loading from '@/components/Loading';

type Props = {
     articleList:Articles[],
     CategoryList:Categories[],
     tagsList:Tags[],
     mutate:KeyedMutator<Articles[]>
}
const ArticleListField = ({mutate,articleList,CategoryList,tagsList}:Props) => {
    const [page,setPage] = useState<number>(1)
    const ITEMS_PER_PAGE = 10
    const [stateKey,setStateKey] = useState<string>("")
    const [titleKey,setTitleKey] = useState<string>("")
    const [catKey,setCatKey] = useState<string>("")
    const router = useRouter();
    const [load,setLoad] = useState<boolean>(false)

    const filteredArticleList = articleList.filter((item) => {
        const cat = !catKey || item.categoryIds.some((c) => {
            return c === catKey
        })
        const title = !titleKey || item.title.includes(titleKey)
        const status = !stateKey || item.status.includes(stateKey)
        return cat && title && status
    })
    const pageCount = Math.ceil(
        filteredArticleList.length / ITEMS_PER_PAGE
    )
    const currentPage = Math.min(page,Math.max(pageCount,1))

    const paginatedArticleList = filteredArticleList.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );
    const deleteArticle = async (id:string) => {
        const ok = window.confirm("記事を削除してもよろしいでしょうか？")
        if(ok){
            try{
                setLoad(true)
                await DeleteArticles(id)
                await mutate()
            } catch(err){
                console.error(err)
            } finally {
                setLoad(false)
            }

        }

    }
    console.log(filteredArticleList)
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
                onChange={(e) => {
                    setTitleKey(e.target.value)
                    setPage(1)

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
                <TextField
                select
                value={stateKey}
                onChange={(e) => {
                    setPage(1)
                    setStateKey(e.target.value)
                }
                }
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
                value={catKey}
                onChange={(e) => {
                    setCatKey(e.target.value)
                    setPage(1)
                }
                }
                label="カテゴリ"
                sx={{
                    width:260,
                    borderRadius:3,
                    bgcolor:"#F5F7FC",
                        "& .MuiOutlinedInput-notchedOutline": {
                        border: "none",
                    },
                }}
                >
                    <MenuItem value="">すべてのカテゴリ</MenuItem>
                    {
                        CategoryList.map((item) => (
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
                        <TableCell 
                            sx={{
                                whiteSpace:"nowrap"
                                }}
                            >タイトル</TableCell>
                        <TableCell 
                            sx={{
                                whiteSpace:"nowrap"
                                }}
                            >カテゴリ&タグ</TableCell>
                        <TableCell 
                            sx={{
                                whiteSpace:"nowrap"
                                }}
                            >ステータス</TableCell>
                        <TableCell 
                            sx={{
                                whiteSpace:"nowrap"
                                }}
                            >更新日</TableCell>
                        <TableCell 
                            sx={{
                                whiteSpace:"nowrap"
                                }}
                            >操作</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                        {
                            paginatedArticleList.map((item) => (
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
                                        <Stack spacing={1}>
                                            <Box sx={{
                                                display:"flex",
                                                gap:.5,
                                                flexWrap:"wrap"
                                            }}>
                                            {
                                            item.tagIds.map((t,i) => {
                                                const tagName = tagsList.find((tName) => {
                                                    return tName.id === t
                                                })?.name
                                                return <Typography color='secondary' sx={{fontSize:"12px"}} key={t}>{tagName}{i !== item.tagIds.length - 1 && ("　/")}</Typography>
                                            })
                                            }
                                            </Box>
                                            <Box sx={{
                                                display:"flex",
                                                gap:.5,
                                                flexWrap:"wrap"
                                            }}>
                                                {
                                                item.categoryIds.map((c,i) => {
                                                const tName = CategoryList.find((cName) => {
                                                    return cName.id === c
                                                })?.name
                
                                                return <Typography color='secondary' sx={{fontSize:"12px"}} key={c}>{tName} {i !== item.categoryIds.length - 1 && ("/")} </Typography>
                                                })
                                                
                                                }
                                            </Box>
                                        </Stack>
                                </Box>
                                </TableCell>
                                <TableCell>{status.find((s) => {
                                    return s.code === item.status
                                })?.label}</TableCell>
                                <TableCell>{item.updatedAt ? new Date(item.updatedAt).toLocaleDateString("ja-JP") : new Date(item.createdAt).toLocaleDateString("ja-JP")}</TableCell>
                                <TableCell>
                                    <IconButton
                                    onClick={() => router.push(`articles/edit?id=${item.id}`)}
                                    color='primary'>
                                        <Edit />
                                    </IconButton>
                                    <IconButton onClick={() => deleteArticle(item.id)} color='error'>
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
                全 {filteredArticleList.length} 件中{" "}
                {filteredArticleList.length === 0
                ? 0
                : (currentPage - 1) * ITEMS_PER_PAGE + 1}
                〜
                {Math.min(
                currentPage * ITEMS_PER_PAGE,
                filteredArticleList.length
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

export default ArticleListField