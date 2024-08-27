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

export const copyDigitalSchema = z.object({
  copiedId: z.string(),
  newId: z.string(),
  transformationTemplateId: z.string().nullable(),
  planId: z.string().nullable(),
  xCoordinate: z.number(),
  yCoordinate: z.number(),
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

export const updateFormFieldDescriptionValueDigitalSchema = z.object({
  id: z.string(),
  description: z.string(),
})

export const updateFormFieldNameDigitalSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const updateFormFieldPlaceholderDigitalSchema = z.object({
  id: z.string(),
  placeholder: z.string(),
})

export const updateFormFieldIsMultiselectDigitalSchema = z.object({
  id: z.string(),
  isMultiselect: z.boolean(),
})

export const updateFormFieldSelectOptionsDigitalSchema = z.object({
  id: z.string(),
  options: z.string(),
})

export const moveFormFieldBelowDigitalSchema = z.object({
  formId: z.string(),
  movedFieldId: z.string(),
  moveBelowFieldId: z.string(),
})

export const moveFormFieldAboveDigitalSchema = z.object({
  formId: z.string(),
  movedFieldId: z.string(),
  moveAboveFieldId: z.string(),
})

export const removeFormFieldDigitalSchema = z.object({
  formId: z.string(),
  id: z.string(),
})

export const deleteEntityDigitalSchema = z.object({
  id: z.string(),
})
