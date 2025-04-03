import { z } from "zod"

const envSchema = z.object({
  NODE_ENV: z.string(),
})

export const env = envSchema.parse( {
  NODE_ENV: process.env.NODE_ENV
})

