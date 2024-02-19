import { createTRPCRouter } from '~/server/api/trpc'
import { projectRouter } from './routers/project'
import { planRouter } from './routers/plan'

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  project: projectRouter,
  plan: planRouter,
})

// export type definition of API
export type AppRouter = typeof appRouter
