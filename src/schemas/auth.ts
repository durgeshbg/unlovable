import { z } from "zod"

export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  name: z.string().min(1).optional(),
})

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
})

export const userResponseSchema = z.object({
  id: z.string(),
  email: z.email(),
  name: z.string().nullable(),
  createdAt: z.coerce.date(),
})

export const authTokenResponseSchema = z.object({
  token: z.string(),
  user: userResponseSchema,
})

export const meResponseSchema = z.object({
  user: userResponseSchema,
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type UserResponse = z.infer<typeof userResponseSchema>
export type AuthTokenResponse = z.infer<typeof authTokenResponseSchema>
