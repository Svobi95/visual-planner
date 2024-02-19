import { createTRPCRouter, publicProcedure } from '../trpc'
import {
  createProjectSchema,
  deleteProjectSchema,
  getSingleProjectSchema,
  updateProjectSchema,
  updateProjectStatusSchema,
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
    const projects = await ctx.db.project.findMany({
      orderBy: [
        {
          name: 'asc',
        },
      ],
    })
    const projectsCount = await ctx.db.project.count()

    return { data: projects, count: projectsCount }
  }),
  create: publicProcedure
    .input(createProjectSchema)
    .mutation(async ({ ctx, input }) => {
      const newProject = await ctx.db.project.create({
        data: {
          name: input.name,
          note: input.note,
          description: '',
          visibleId: Math.floor(Math.random() * 90000) + 10000,
        },
      })

      return newProject
    }),
  update: publicProcedure
    .input(updateProjectSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedProject = await ctx.db.project.update({
        where: { id: input.id },
        data: {
          name: input.name,
          description: input.description,
        },
      })

      return updatedProject
    }),
  updateStatus: publicProcedure
    .input(updateProjectStatusSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedProject = await ctx.db.project.update({
        where: { id: input.id },
        data: {
          status: input.status,
        },
      })

      return updatedProject
    }),
  delete: publicProcedure
    .input(deleteProjectSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.project.delete({ where: { id: input.id } })

      return 'Success'
    }),
})
