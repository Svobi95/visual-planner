import { z } from 'zod'

export const getSingleStationSchema = z.object({
  id: z.string(),
})

export const deleteStationSchema = z.object({
  id: z.string(),
})

export const createStationSchema = z.object({
  name: z.string(),
})

export const updateStationSchema = z.object({
  id: z.string(),
  name: z.string(),
})
