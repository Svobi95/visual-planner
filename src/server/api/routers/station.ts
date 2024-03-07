import {
  createStationSchema,
  deleteStationSchema,
  getSingleStationSchema,
  updateStationSchema,
} from '~/validation/station'
import { createTRPCRouter, publicProcedure } from '../trpc'

export const stationRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const stations = await ctx.db.station.findMany({
      orderBy: [
        {
          name: 'asc',
        },
      ],
    })
    const stationsCount = await ctx.db.station.count()

    return { data: stations, count: stationsCount }
  }),
  getSingle: publicProcedure
    .input(getSingleStationSchema)
    .query(async ({ ctx, input }) => {
      const station = await ctx.db.station.findUnique({
        where: { id: input.id },
      })

      return station
    }),
  create: publicProcedure
    .input(createStationSchema)
    .mutation(async ({ ctx, input }) => {
      const newStation = await ctx.db.station.create({
        data: {
          name: input.name,
        },
      })

      return newStation
    }),
  update: publicProcedure
    .input(updateStationSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedStation = await ctx.db.station.update({
        where: { id: input.id },
        data: {
          name: input.name,
        },
      })

      return updatedStation
    }),
  delete: publicProcedure
    .input(deleteStationSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.station.delete({
        where: { id: input.id },
      })

      return 'Success'
    }),
})
