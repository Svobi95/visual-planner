import { z } from 'zod'

export const getSinglePlanSchema = z.object({
  id: z.string(),
})

export const getAllPlansInProjectSchema = z.object({
  projectId: z.string(),
})

export const deletePlanSchema = z.object({
  id: z.string(),
})

export const createPlanSchema = z.object({
  projectId: z.string(),
  name: z.string(),
})

export const updatePlanSchema = z.object({
  id: z.string(),
  name: z.string(),
})
