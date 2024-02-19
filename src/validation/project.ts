import { ProjectStatus } from '@prisma/client'
import { z } from 'zod'

export const getSingleProjectSchema = z.object({
  id: z.string(),
})

export const deleteProjectSchema = z.object({
  id: z.string(),
})

export const createProjectSchema = z.object({
  name: z.string(),
  note: z.string().optional(),
})

export const updateProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
})

export const updateProjectStatusSchema = z.object({
  id: z.string(),
  status: z.nativeEnum(ProjectStatus),
})
