import { createTRPCRouter } from '~/server/api/trpc'
import { projectRouter } from './routers/project'
import { planRouter } from './routers/plan'
import { stationRouter } from './routers/station'
import { transformationRouter } from './routers/transformation'
import { digitalsRouter } from './routers/digitals'
import { taskRouter } from './routers/task'

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  project: projectRouter,
  plan: planRouter,
  station: stationRouter,
  transformation: transformationRouter,
  digital: digitalsRouter,
  task: taskRouter,
})

// export type definition of API
export type AppRouter = typeof appRouter
