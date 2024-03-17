import { FormInputType } from '@prisma/client'
import { z } from 'zod'

export const getSingleFormSchema = z.object({
  id: z.string(),
})

export const getSingleFileSchema = z.object({
  id: z.string(),
})

export const updateNameDigitalSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const updateFileDescriptionDigitalSchema = z.object({
  id: z.string(),
  description: z.string(),
})

export const updateFileTypesDigitalSchema = z.object({
  id: z.string(),
  fileTypes: z.string(),
})

export const addFormFieldDigitalSchema = z.object({
  id: z.string(),
  type: z.nativeEnum(FormInputType),
})

export const removeFormFieldDigitalSchema = z.object({
  id: z.string(),
})

export const deleteEntityDigitalSchema = z.object({
  id: z.string(),
})
