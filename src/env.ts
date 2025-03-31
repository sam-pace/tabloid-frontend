import { z } from "zod"

const envSchema = z.object({
  NEXT_PUBLIC_USERS_API_URL: z.string(),
  NEXT_PUBLIC_TABLOID_API_URL: z.string(),
})

export const env = envSchema.parse( {
  NEXT_PUBLIC_USERS_API_URL: process.env.NEXT_PUBLIC_USERS_API_URL,
  NEXT_PUBLIC_TABLOID_API_URL: process.env.NEXT_PUBLIC_TABLOID_API_URL,
})

