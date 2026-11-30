import z from "zod";

export const tagSchema = z.object({
    name: z.string().nonempty("カテゴリ名を入力してください"),
    slug: z.string().nonempty("スラッグ名を入力してください"),
})

export type TagFormValues = z.infer<typeof tagSchema>