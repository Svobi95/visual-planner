import { createTRPCRouter, publicProcedure } from '../trpc'
import {
  createProjectSchema,
  getSingleProjectSchema,
} from '~/validation/project'

export const projectRouter = createTRPCRouter({
  getSingle: publicProcedure
    .input(getSingleProjectSchema)
    .query(async ({ ctx, input }) => {
      const project = await ctx.db.project.findUniqueOrThrow({
        where: { id: input.id },
      })

      return project
    }),
  getAll: publicProcedure.query(async ({ ctx }) => {
    const projects = await ctx.db.project.findMany()

    return projects
  }),
  create: publicProcedure
    .input(createProjectSchema)
    .mutation(async ({ ctx, input }) => {
      const newProject = await ctx.db.project.create({
        data: {
          name: input.name,
          note: input.note,
          description: '',
        },
      })

      return newProject
    }),
})
