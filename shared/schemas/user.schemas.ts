import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  password: z.string().min(8),
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const refreshSchema = z.object({
  refreshToken: z.string().min(1),
});

export const registerResponseSchema = z.object({
  id: z.number(),
  email: z.string(),
  username: z.string(),
  avatar: z.string().nullable(),
  accessToken: z.string(),
  refreshToken: z.string(),
})

export const loginResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: z.object({
    id: z.number(),
    email: z.string(),
    username: z.string(),
    avatar: z.string().nullable(),
  }),
})

export const refreshResponseSchema = z.object({
  accessToken: z.string(),
})

export type RegisterResponseDto = z.infer<typeof registerResponseSchema>
export type LoginResponseDto = z.infer<typeof loginResponseSchema>
export type RefreshResponseDto = z.infer<typeof refreshResponseSchema>
export type RegisterDto = z.infer<typeof registerSchema>
export type LoginDto = z.infer<typeof loginSchema>
export type refreshDto = z.infer<typeof refreshSchema>
