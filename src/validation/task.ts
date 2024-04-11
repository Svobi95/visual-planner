import { TaskType } from '@prisma/client'
import { z } from 'zod'

export const getSingleTaskSchema = z.object({
  id: z.string(),
})

export const deleteTaskSchema = z.object({
  id: z.string(),
})

export const createTaskSchema = z.object({
  transformationDefinitionId: z.string(),
  title: z.string(),
  taskType: z.nativeEnum(TaskType),
})

export const updateTitleTaskSchema = z.object({
  id: z.string(),
  title: z.string(),
})

export const updateDescriptionTaskSchema = z.object({
  id: z.string(),
  description: z.string(),
})

export const addOptionTaskSchema = z.object({
  id: z.string(),
})

export const updateOptionTaskSchema = z.object({
  id: z.string(),
  title: z.string(),
})

export const deleteOptionTaskSchema = z.object({
  id: z.string(),
})
