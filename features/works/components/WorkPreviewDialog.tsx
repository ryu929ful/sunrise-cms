"use client"
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material"

type Props = {
    open:boolean,
    onClose:() => void,
    title:string,
    description:string,
    content:string
}
import CloseIcon from "@mui/icons-material/Close";
import LexicalPreview from "./LexicalPreview";

const WorkPreviewDialog = ({
    open,
    onClose,
    title,
    description,
    content}:Props) => {
  return (
    <Dialog
    open={open}
    onClose={onClose}
    fullWidth
    maxWidth="md"
    >
        <DialogTitle
        sx={{
            display:"flex",
            alignItems:"center",
            justifyContent:"space-between"
        }}
        >
            制作実績プレビュー
            <IconButton onClick={onClose}>
                <CloseIcon />
            </IconButton>
        </DialogTitle>
        <DialogContent dividers>
            <Box
            sx={{
                py:4
            }}
            >
                <Typography
                component={"h1"}
                sx={{
                    fontSize:{
                        sx:26,
                        md:36
                    },
                    fontWeight:700,
                    mb:3
                }}
                >
                    {
                        title || "制作実績タイトル"
                    }

                </Typography>
                <Typography sx={{
                    color:"text.secondary",
                    whiteSpace:"pre-line",
                    mb:5
                }}>
                    {description || "記事概要"}
                </Typography>
                <LexicalPreview content={content} />
            </Box>

        </DialogContent>
    </Dialog>
  )
}

export default WorkPreviewDialog