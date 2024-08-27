import { z } from 'zod'

export const getSingleTransformationSchema = z.object({
  id: z.string(),
})

export const getAllTransformationsInPlanSchema = z.object({
  planId: z.string(),
})

export const deleteTransformationSchema = z.object({
  id: z.string(),
})

export const createTransformationSchema = z.object({
  id: z.string(),
  planId: z.string().nullable(),
  transformationTemplateId: z.string().nullable(),
  name: z.string(),
  xCoordinate: z.number(),
  yCoordinate: z.number(),
})

export const copyTransformationSchema = z.object({
  copiedId: z.string(),
  newId: z.string(),
  xCoordinate: z.number(),
  yCoordinate: z.number(),
})

export const createFromTemplateTransformationSchema = z.object({
  planId: z.string(),
  transformationTemplateId: z.string(),
  xCoordinate: z.number(),
  yCoordinate: z.number(),
})

export const updateNameTransformationSchema = z.object({
  id: z.string(),
  name: z.string(),
})

export const updateNoteTransformationSchema = z.object({
  id: z.string(),
  note: z.string(),
})

export const updateStationTransformationSchema = z.object({
  id: z.string(),
  stationId: z.string().nullable(),
})

export const updateCoordinatesTransformationSchema = z.object({
  id: z.string(),
  xCoordinate: z.number(),
  yCoordinate: z.number(),
})

export const connectTransformationsTransformationSchema = z.object({
  inputTransformationId: z.string(),
  outputTransformationId: z.string(),
})

export const changeConnectedTransformationOutputTransformationSchema = z.object(
  {
    inputTransformationId: z.string(),
    oldOutputTransformationId: z.string(),
    newOutputTransformationId: z.string(),
  },
)

export const changeConnectedTransformationInputTransformationSchema = z.object({
  outputTransformationId: z.string(),
  oldInputTransformationId: z.string(),
  newInputTransformationId: z.string(),
})

export const removeTransformationConnectionTransformationSchema = z.object({
  inputTransformationId: z.string(),
  outputTransformationId: z.string(),
})

export const addInputToTransformationSchema = z.object({
  transformationId: z.string(),
  inputEntityId: z.string(),
  inputEntityType: z.union([z.literal('file'), z.literal('form')]),
})

export const updateInputFromTransformationSchema = z.object({
  transformationId: z.string(),
  oldEntityId: z.string(),
  oldEntityType: z.union([z.literal('file'), z.literal('form')]),
  newEntityId: z.string(),
  newEntityType: z.union([z.literal('file'), z.literal('form')]),
})

export const updateEntityToNewInputTransformationSchema = z.object({
  oldTransformationId: z.string(),
  newTransformationId: z.string(),
  inputEntityId: z.string(),
  inputEntityType: z.union([z.literal('file'), z.literal('form')]),
})

export const updateEntityToNewOutputTransformationSchema = z.object({
  oldTransformationId: z.string(),
  newTransformationId: z.string(),
  outputEntityId: z.string(),
  outputEntityType: z.union([z.literal('file'), z.literal('form')]),
})

export const removeInputFromTransformationSchema = z.object({
  transformationId: z.string(),
  inputEntityId: z.string(),
  inputEntityType: z.union([z.literal('file'), z.literal('form')]),
})

export const addOutputToTransformationSchema = z.object({
  transformationId: z.string(),
  outputEntityId: z.string(),
  outputEntityType: z.union([z.literal('file'), z.literal('form')]),
})

export const removeOutputFromTransformationSchema = z.object({
  transformationId: z.string(),
  outputEntityId: z.string(),
  outputEntityType: z.union([z.literal('file'), z.literal('form')]),
})
