"use client"

import AddButton from '@/components/AddButton'
import Loading from '@/components/Loading'
import PageTitle from '@/components/PageTitle'
import fetchArticleList from '@/lib/articles/fetchArticleList'
import FetchWorksList from '@/lib/works/FetchWorksList'
import { Articles } from '@/types/articleTypes'
import { Works } from '@/types/worksTypes'
import { Alert, Box, Button, List, ListItem, Paper, Stack, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material'
import useSWR from 'swr'
import NorthEastIcon from '@mui/icons-material/NorthEast';
import { status } from '@/lib/status/status'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

// 先月比を計算
const calculateMonthlyGrowth = (
    current: number,
    previous: number
): string => {
    if (previous === 0) return "比較不可"

    const growth = ((current - previous) / previous) * 100

    return `${growth > 0 ? "+" : ""}${growth.toFixed(1)}%`
}

const DashBord = () => {
    const {data:session,status:sessionStatus} = useSession()
    const userName = session?.user?.name
    const router = useRouter()
    const {
        data: worksList,
        error: worksError,
        isLoading: worksLoading
    } = useSWR<Works[]>("works/", FetchWorksList)

    const {
        data: articlesList,
        error: articlesError,
        isLoading: articlesLoading
    } = useSWR<Articles[]>("articles/", fetchArticleList)

    if (articlesLoading || worksLoading) {
        return <Loading />
    }

    if (worksError || articlesError) {
        return (
            <Alert severity="error">
                データの読み込みに失敗しました。
            </Alert>
        )
    }

    if (!articlesList || !worksList) {
        return <Loading />
    }

    // 月の開始日を取得
    const now = new Date()

    const currentMonth = new Date(
        now.getFullYear(),
        now.getMonth(),
        1
    )

    const previousMonth = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1
    )

    const nextMonth = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        1
    )

    // 今月の記事
    const currentArticle = articlesList.filter((item) => {
        const date = new Date(item.createdAt)
        return date >= currentMonth && date < nextMonth
    })

    // 先月の記事
    const previousArticle = articlesList.filter((item) => {
        const date = new Date(item.createdAt)
        return date >= previousMonth && date < currentMonth
    })

    // 今月の制作実績
    const currentWorks = worksList.filter((item) => {
        const date = new Date(item.createdAt)
        return date >= currentMonth && date < nextMonth
    })

    // 先月の制作実績
    const previousWorks = worksList.filter((item) => {
        const date = new Date(item.createdAt)
        return date >= previousMonth && date < currentMonth
    })

    // 公開制作実績
    const publishedWorks = worksList.filter(
        (item) => item.status === "published"
    ).length

    const currentPublishedWorks = currentWorks.filter(
        (item) => item.status === "published"
    )

    const previousPublishedWorks = previousWorks.filter(
        (item) => item.status === "published"
    )

    const publishedWorksGrowth = calculateMonthlyGrowth(
        currentPublishedWorks.length,
        previousPublishedWorks.length
    )

    // 公開記事
    const publishedArticles = articlesList.filter(
        (item) => item.status === "published"
    ).length

    const currentPublishedArticles = currentArticle.filter(
        (item) => item.status === "published"
    )

    const previousPublishedArticles = previousArticle.filter(
        (item) => item.status === "published"
    )

    const publishedArticlesGrowth = calculateMonthlyGrowth(
        currentPublishedArticles.length,
        previousPublishedArticles.length
    )

    // 下書き記事
    const draftArticles = articlesList.filter(
        (item) => item.status === "draft"
    ).length

    const currentDraftArticles = currentArticle.filter(
        (item) => item.status === "draft"
    )

    const previousDraftArticles = previousArticle.filter(
        (item) => item.status === "draft"
    )
    console.log("過去の記事",previousArticle)

    const draftArticlesGrowth = calculateMonthlyGrowth(
        currentDraftArticles.length,
        previousDraftArticles.length
    )

    // 総コンテンツ
    const allContentsLength = articlesList.length + worksList.length

    const currentAllContents = [
        ...currentArticle,
        ...currentWorks
    ]
    console.log("すべてのコンテンツ",currentAllContents)
    const latestContents = [...articlesList,...worksList].sort((a,b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }).slice(0,4)

    console.log("最新記事",latestContents)
    const makeSureIsWorkOrArticle = (data:Articles | Works) => {
        if("technologyIds" in data){
            return "works"
        }
        return "articles"
    }

    const previousAllContents = [
        ...previousArticle,
        ...previousWorks
    ]

    const allContentsGrowth = calculateMonthlyGrowth(
        currentAllContents.length,
        previousAllContents.length
    )

    // カードのデータ
    const dashboardItems = [
        {
            label: "公開制作実績",
            count: publishedWorks,
            growth: publishedWorksGrowth
        },
        {
            label: "公開記事",
            count: publishedArticles,
            growth: publishedArticlesGrowth
        },
        {
            label: "下書き記事",
            count: draftArticles,
            growth: draftArticlesGrowth
        },
        {
            label: "総コンテンツ",
            count: allContentsLength,
            growth: allContentsGrowth
        }
    ]

    const quickActionData = [
        {
            label:"制作実績を追加",
            href:"/admin/works/new"
        },
        {
            label:"記事を追加",
            href:"/admin/articles/new"
        },
        {
            label:"メディアを管理",
            href:"/admin/media"
        },
        {
            label:"サイトを確認",
            href:""
        },
    ]

    return (
        <Stack direction="column" spacing={4}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}
            >
                <PageTitle
                    title={`おかえりなさい、${userName}さん`}
                    subTitle="Sunrise CMSのコンテンツを一元管理できます。"
                />
                <AddButton
                    name="制作実績登録"
                    href="/admin/works/new"
                />
            </Box>

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "left",
                    flexWrap: "wrap",
                    gap: 3
                }}
            >
                {dashboardItems.map((item) => (
                    <Paper
                        key={item.label}
                        elevation={1}
                        sx={{
                            p: 3,
                            flex: 1,
                            minWidth: 200
                        }}
                    >
                        <Stack spacing={2}>
                            <Typography
                                sx={{
                                    fontSize: "15px",
                                    color: "#66738F"
                                }}
                            >
                                {item.label}
                            </Typography>

                            <Typography
                                sx={{ fontWeight: 700 }}
                                variant="h4"
                            >
                                {item.count}件
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "12px",
                                    color: item.growth.startsWith("-")
                                        ? "#E53935"
                                        : "#4354DC"
                                }}
                            >
                                先月比 {item.growth}
                            </Typography>
                        </Stack>
                    </Paper>
                ))}
            </Box>
            <Box 
            sx={{
                display:"flex",
                alignContent:"center",
                justifyContent:"left",
                gap:3
            }}>
                <Paper elevation={1} 
                sx={{
                    p:3,
                    flex:1
                }}>
                    <Typography sx={{
                        fontWeight:700,
                    }}>最近の更新</Typography>
                    <Table sx={{
                        mt:1
                    }}>
                        <TableBody>
                        {
                            latestContents.map((item) => {
                                const page = makeSureIsWorkOrArticle(item)
                                console.log("id",{page:page,id:item.id,title:item.title})
                                return (
                        <TableRow
                        onClick={() => router.push(`/admin/${page}/edit?id=${item.id}`)}
                        sx={{
                                cursor:"pointer",
                                transition: "0.2s",
                                "&:hover": {
                                    bgcolor: "#EDF1FF",
                                    color: "#4354DC"
                                }
                            }} key={item.id}>
                            <TableCell>
                                <Typography sx={{fontSize:"15px",fontWeight:700}}>
                                {item.title}
                                </Typography>
                                </TableCell>
                            <TableCell sx={{
                                cursor:"pointer"
                            }}>
                                <Typography sx={{fontSize:"13px",color:"#66738F"}}>
                                {
                                    status.find((i) => {
                                    return i.code === item.status
                                })?.label}・{new Date(item.createdAt).toLocaleDateString()
                                }
                                </Typography>
                            </TableCell>
                        </TableRow>
                                )
                            }
                            )
                        }
                        </TableBody>
                    </Table>

                </Paper>
                <Paper elevation={1} 
                sx={{
                    p:3,
                    flex:.5
                }}>
                    <Typography sx={{
                        fontWeight:700,
                    }}>クイックアクション</Typography>
                    <List sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        mt:1
                    }}>
                        {
                            quickActionData.map((item) => (
                            <ListItem 
                            onClick={() => router.push(item.href)}
                            key={item.label} sx={{
                            background:"#F5F7FC",
                            fontSize:"15px",
                            color:"black",
                            fontWeight:700,
                            cursor:"pointer",
                            borderRadius:3,
                            p:1.5
                        }}>
                            <NorthEastIcon sx={{
                            mr:1,
                            }}/>
                            {item.label}
                        </ListItem>
                            ))
                        }

                    </List>

                </Paper>

            </Box>
        </Stack>
    )
}

export default DashBord