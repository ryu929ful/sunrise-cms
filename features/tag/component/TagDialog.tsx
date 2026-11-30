import { CategoryFormValues } from "@/validation/categories/categoryTypes"
import { TagFormValues } from "@/validation/tags/tagSchema"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material"
import { Dispatch, SetStateAction } from "react"
import { Controller, useFormContext } from "react-hook-form"

type Props = {
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>
}

const TagDialog = ({open,setOpen}:Props) => {
        const {control,formState:{errors}} = useFormContext<TagFormValues>()
        const handleClose = () => {
        setOpen(false)
    }
  return (
        <Dialog fullWidth maxWidth="sm" open={open} onClose={handleClose}>
        <Stack 
        direction={"column"} 
        spacing={3} 
        sx={{p:3}}>
        <DialogTitle>
            タグを追加
        </DialogTitle>
        <DialogContent>
            <Stack
            direction={"column"} 
            spacing={2}
            >
            <Controller
            control={control}
            name="name"
            render={({field}) => (
                <TextField
                {...field}
                label="タグ名"
                placeholder="バックエンド"
                error={!!errors.name}
                helperText={errors.name?.message}
                />
            )}
            />
            <Controller
            control={control}
            name="slug"
            render={({field}) => (
                <TextField
                {...field}
                label="スラッグ"
                placeholder="backend"
                error={!!errors.slug}
                helperText={errors.slug?.message}
                />
            )}
            />
            </Stack>
        </DialogContent>
        <DialogActions
        sx={{
            display:"flex",
            gap:2
        }}
        >
            <Button
            size="medium"
            variant="outlined"
            onClick={handleClose}
            >
                キャンセル
            </Button>
            <Button
            size="medium"
            sx={{
                bgcolor:"#4354DC"
            }}
            variant="contained"
            type="submit"
            form="tag"
            >
                登録
            </Button>
        </DialogActions>
        </Stack>
    </Dialog>
  )
}

export default TagDialog