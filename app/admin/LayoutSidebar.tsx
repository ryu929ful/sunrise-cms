"use client"
import { ReactNode, useMemo, useState } from 'react'
import {AppBar, Box, Drawer, IconButton, InputAdornment, List, ListItemButton, ListItemIcon, ListItemText, TextField, Toolbar, Typography} from "@mui/material"
import DashboardIcon from "@mui/icons-material/Dashboard";
import ArticleIcon from "@mui/icons-material/Article";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import PermMediaOutlinedIcon from "@mui/icons-material/PermMediaOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SearchIcon from "@mui/icons-material/Search";
import Link from "next/link"
import { usePathname } from 'next/navigation';
import LogoutButton from '@/features/login/component/LogoutButton';
import UserProfile from '@/features/login/component/UserProfile';
import useSWR from 'swr';
import fetchArticleList from '@/lib/articles/fetchArticleList';
import FetchWorksList from '@/lib/works/FetchWorksList';
import { Article } from '@/generated/prisma/client';
import { Works } from '@/types/worksTypes';
import MenuIcon from "@mui/icons-material/Menu";
const LayoutSidebar = ({children}:{children:ReactNode}) => {
    const menuItems = [
        {label:"ダッシュボード",href:"/admin",icon:<DashboardIcon />},
        {label:"制作実績",href:"/admin/works",icon:<WorkOutlineIcon />},
        {label:"記事管理",href:"/admin/articles",icon:<ArticleIcon />},
        {label:"カテゴリ",href:"/admin/categories",icon:<FolderOutlinedIcon />},
        {label:"タグ",href:"/admin/tags",icon:<LocalOfferOutlinedIcon />},
        {label:"メディア",href:"/admin/media",icon:<PermMediaOutlinedIcon />},
        {label:"設定",href:"/admin/settings",icon:<SettingsOutlinedIcon />},
    ]
    const path = usePathname()
    const {
        data:articleList,
        isLoading:articleLoading,
        error:articleError
    } = useSWR<Article[]>("articles/",fetchArticleList)
    const {
        data:worksList,
        isLoading:worksLoading,
        error:workseError
    } = useSWR<Works[]>("works/",FetchWorksList)
    const [searchKey,setSearchKey] = useState<string>("")
    const searchResults = useMemo(() => {
        const keyword = searchKey.trim().toLocaleLowerCase()
        if(!keyword){
            return{
                articles:[],
                works:[]
            }
        }
        return{
            articles:(articleList ?? []).filter((item) => {
                return item.title.toLocaleLowerCase().includes(keyword)
            }),
            works:(worksList ?? []).filter((item) => {
                return item.title.toLocaleLowerCase().includes(keyword)
            })
        }

    },[articleList, worksList, searchKey])
    const [sidebarOpen,setSidebarOpen] = useState<boolean>(true)
    const drawerWidth = sidebarOpen ? 235 : 64

  return (
    <Box sx={{
        display:"flex",
        minHeight:"100vh",
        bgcolor:"#F5F7FC"
    }}>
        <AppBar position='fixed' elevation={0} sx={{
            color:"#000",
            bgcolor:"#fff",
            width:`calc(100% - ${drawerWidth}px)`,
            ml:`${drawerWidth}px`,
            transition: "width 0.2s ease, margin-left 0.2s ease",
        }}>
            <Box sx={{
                height:74,
                display:"flex",
                alignItems:"center",
                justifyContent:"space-between",
                px: "24px",
                gap: 2,
            }}>
                <Box
                sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                minWidth: 0,
                }}  
                >
                <IconButton
                    onClick={() => setSidebarOpen((prev) => !prev)}
                    aria-label={
                    sidebarOpen
                        ? "サイドバーを収納"
                        : "サイドバーを展開"
                    }
                >
                    <MenuIcon />
                </IconButton>
                <Box sx={{
                    position:"relative",
                    width:500
                }}>
                <TextField 
                variant='standard'
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                sx={{
                    width:580
                }}
                slotProps={{
                input: {
                    startAdornment: (
                    <InputAdornment position="start">
                        <SearchIcon />
                    </InputAdornment>
                    ),
                },
                }}
                placeholder='記事・制作実績を検索...'
                />
                {
                    searchKey !== "" && (
                        <Box
                        sx={{
                            position: "absolute",
                            top: "calc(100% + 12px)",
                            left: 0,
                            width: "100%",
                            bgcolor: "#fff",
                            boxShadow: 3,
                            borderRadius: 2,
                            zIndex: 1300,
                            maxHeight: 350,
                            overflowY: "auto",
                            py: 1,
                        }}
                        >
                        {(articleLoading || worksLoading) ? (
                            <Typography sx={{ p: 2 }}>
                            検索中...
                            </Typography>
                        ) : (articleError || workseError) ? (
                            <Typography color="error" sx={{ p: 2 }}>
                            検索に失敗しました
                            </Typography>
                        ) : (
                            <>
                            {searchResults.articles.map((article) => (
                                <ListItemButton
                                key={`article-${article.id}`}
                                component={Link}
                                href={`/admin/articles/edit?id=${article.id}`}
                                onClick={() => setSearchKey("")}
                                >
                                <ListItemIcon
                                >
                                    <ArticleIcon />
                                </ListItemIcon>
                                <ListItemText
                                    primary={article.title}
                                    secondary="記事"
                                />
                                </ListItemButton>
                            ))}

                            {searchResults.works.map((work) => (
                                <ListItemButton
                                key={`work-${work.id}`}
                                component={Link}
                                href={`/admin/works/edit?id=${work.id}`}
                                onClick={() => setSearchKey("")}
                                >
                                <ListItemIcon>
                                    <WorkOutlineIcon />
                                </ListItemIcon>
                                <ListItemText
                                    primary={work.title}
                                    secondary="制作実績"
                                />
                                </ListItemButton>
                            ))}

                            {searchResults.articles.length === 0 &&
                                searchResults.works.length === 0 && (
                                <Typography sx={{ p: 2 }} color="text.secondary">
                                    検索結果がありません
                                </Typography>
                                )}
                            </>
                        )}
                        </Box>
                    )
                }
                </Box>
                </Box>
                <Box
                sx={{
                    display:"flex",
                    alignItems:"center",
                    gap:2
                }}
                >
                    <UserProfile />
                    <LogoutButton />
                </Box>

            </Box>

        </AppBar>
        <Drawer variant='permanent'
        sx={{
            flexShrink:0,
            height:"100vh",
            width:drawerWidth,
            "& .MuiDrawer-paper":{
                bgcolor:"#111B36",
                width:drawerWidth,
                boxSizing:"border-box"
            }
        }}
        >
            <Box sx={{
                height:"74px",
                color:"white",
            }}>
            <Typography variant='h6' sx={{
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                mt:sidebarOpen?0:2,
                mb:sidebarOpen?0:2
            }}>
                <Box component={"img"}
                src={sidebarOpen ? "/sunrise-icon.png" : "/small-icon.png"}
                alt='sunrise-CMS-icon'
                sx={{
                    width:sidebarOpen ? 200 : 50,
                    height:"auto"
                }}
                >
                    

                </Box>
            </Typography>
            <List sx={{px:1.5}}>
                {
                    menuItems.map((item) => (
                <ListItemButton 
                key={item.href}
                component={Link}
                href={item.href}
                selected={path === item.href}
                sx={{
                    minHeight: 48,
                    justifyContent: sidebarOpen ? "initial" : "center",
                    px: sidebarOpen ? 2 : 0,
                    borderRadius: 3,
                "&.Mui-selected": {
                    backgroundColor: "#253A7F",
                    color: "#fff",
                    borderRadius:3,
                },
                "&.Mui-selected:hover": {
                    borderRadius:3,
                    backgroundColor: "#253A7F",
                },
                }}
                >
                    <ListItemIcon sx={
                    {
                    color: "white",
                    minWidth: sidebarOpen ? 40 : 0,
                    justifyContent: "center"
                    }
                }
                    >{item.icon}</ListItemIcon>
                    {
                        sidebarOpen&&(
                            <ListItemText>{item.label}</ListItemText>
                        )
                    }
                </ListItemButton>
                    ))
                }

            </List>
            </Box>

        </Drawer>
        <Box sx={{    
            flex: 1,
            minWidth: 0,
            p:"30px 40px"
    }}>
            <Toolbar />
        {children}
        </Box>
    </Box>
  )
}

export default LayoutSidebar