"use client"
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LexicalPreview from "./LexicalPreview";

type Props = {
    open:boolean,
    onClose:() => void,
    title:string,
    description:string,
    content:string
}
const ArticlePreviewDialog = ({
    open,
    onClose,
    title,
    description,
    content
}:Props) => {
  return (
    <Dialog
    open={open}
    onClose={onClose}
    fullWidth
    maxWidth="md"
    >
        <DialogTitle sx={{
            display:"flex",
            alignItems:"center",
            justifyContent:"space-between"
        }}>
            記事プレビュー
            <IconButton onClick={onClose}>
                <CloseIcon />
            </IconButton>

        </DialogTitle>
        <DialogContent dividers>
            <Box sx={{
                py:4
            }}>
                <Typography
                component={"h1"}
                sx={{
                    fontSize:{
                        sx:26,
                        md:36,
                    },
                    fontWeight:700,
                    mb:3
                }}
                >
                    {
                        title || "記事タイトル"
                    }
                </Typography>
                <Typography
                sx={{
                    color:"text.secondary",
                    whiteSpace:"pre-line",
                    mb:5
                }}
                >
                    {
                        description || "記事概要"
                    }
                </Typography>
                <LexicalPreview content={content} />

            </Box>
        </DialogContent>
    </Dialog>
  )
}

export default ArticlePreviewDialog


