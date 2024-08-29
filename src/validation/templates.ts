import { z } from 'zod'

export const getSingleTransformationTemplateSchema = z.object({
  id: z.string(),
})

export const createTransformationTemplateSchema = z.object({
  name: z.string(),
})

export const createFromExistingTemplateSchema = z.object({
  transformationId: z.string(),
})

export const updateTransformationTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const deleteTransformationTemplateSchema = z.object({
  id: z.string(),
})
