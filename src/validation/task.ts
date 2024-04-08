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

export const updateTaskSchema = z.object({
  id: z.string(),
  title: z.string(),
})
