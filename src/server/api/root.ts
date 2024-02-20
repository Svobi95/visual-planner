import { createTRPCRouter } from '~/server/api/trpc'
import { projectRouter } from './routers/project'
import { planRouter } from './routers/plan'
import { stationRouter } from './routers/station'

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  project: projectRouter,
  plan: planRouter,
  station: stationRouter,
})

// export type definition of API
export type AppRouter = typeof appRouter
