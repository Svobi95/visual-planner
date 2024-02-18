import { z } from 'zod'

export const getSingleProjectSchema = z.object({
  id: z.string(),
})

export const createProjectSchema = z.object({
  name: z.string(),
  note: z.string().optional(),
})
