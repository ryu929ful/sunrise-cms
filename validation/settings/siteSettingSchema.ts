import z from "zod";

export const siteSettingSchema = z.object({
        siteName:z.string().min(1,"サイト名は必須項目です"),
        siteDescription:z.string(),
        siteUrl:z.string(),
})

export type SiteSettingFormValues = z.infer<typeof siteSettingSchema>