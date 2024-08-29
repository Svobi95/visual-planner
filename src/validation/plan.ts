import { DigitalEntityType } from '@prisma/client'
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

export const createFromExistingPlanSchema = z.object({
  projectId: z.string(),
  planId: z.string(),
})

export const updatePlanSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const addUnassignedEntityToPlanSchema = z.object({
  planId: z.string().nullable(),
  transformationTemplateId: z.string().nullable(),
  entityId: z.string(),
  entityType: z.nativeEnum(DigitalEntityType),
  entityName: z.string(),
  entityXCoordinate: z.number(),
  entityYCoordinate: z.number(),
})

export const updateCoordinatesOfEntitySchema = z.object({
  id: z.string(),
  entityType: z.union([z.literal('file'), z.literal('form')]),
  xCoordinate: z.number(),
  yCoordinate: z.number(),
})
