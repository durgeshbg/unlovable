import z from "zod"

export const fileSchema = z.object({
  path: z.string(),
  content: z.string(),
  language: z.string(),
})

export const projectSchema = z.array(fileSchema)

export type ProjectFile = z.infer<typeof fileSchema>
export type Project = z.infer<typeof projectSchema>
