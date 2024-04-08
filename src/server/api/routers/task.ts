import {
  createTaskSchema,
  deleteTaskSchema,
  getSingleTaskSchema,
  updateTaskSchema,
} from '~/validation/task'
import { createTRPCRouter, publicProcedure } from '../trpc'

export const taskRouter = createTRPCRouter({
  getSingle: publicProcedure
    .input(getSingleTaskSchema)
    .query(async ({ ctx, input }) => {
      const task = await ctx.db.taskDefinition.findUniqueOrThrow({
        where: { id: input.id },
      })

      return task
    }),
  create: publicProcedure
    .input(createTaskSchema)
    .mutation(async ({ ctx, input }) => {
      const newProject = await ctx.db.taskDefinition.create({
        data: {
          title: input.title,
          transformationDefinitionId: input.transformationDefinitionId,
          description: '',
          type: input.taskType,
          createdAt: new Date(),
        },
      })

      return newProject
    }),
  update: publicProcedure
    .input(updateTaskSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedProject = await ctx.db.taskDefinition.update({
        where: { id: input.id },
        data: {
          title: input.title,
        },
      })

      return updatedProject
    }),
  delete: publicProcedure
    .input(deleteTaskSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.taskDefinition.delete({ where: { id: input.id } })

      return 'Success'
    }),
})
