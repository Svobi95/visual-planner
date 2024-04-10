import {
  addOptionTaskSchema,
  createTaskSchema,
  deleteOptionTaskSchema,
  deleteTaskSchema,
  getSingleTaskSchema,
  updateDescriptionTaskSchema,
  updateOptionTaskSchema,
  updateTitleTaskSchema,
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
  updateTitle: publicProcedure
    .input(updateTitleTaskSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedProject = await ctx.db.taskDefinition.update({
        where: { id: input.id },
        data: {
          title: input.title,
        },
      })

      return updatedProject
    }),
  updateDescription: publicProcedure
    .input(updateDescriptionTaskSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedProject = await ctx.db.taskDefinition.update({
        where: { id: input.id },
        data: {
          description: input.description,
        },
      })

      return updatedProject
    }),
  addOption: publicProcedure
    .input(addOptionTaskSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.taskDefinitionOption.create({
        data: {
          taskDefinitionId: input.id,
          title: '',
        },
      })

      return
    }),
  updateOption: publicProcedure
    .input(updateOptionTaskSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedOption = await ctx.db.taskDefinitionOption.update({
        where: { id: input.id },
        data: {
          title: input.title,
        },
      })

      return updatedOption
    }),
  deleteOption: publicProcedure
    .input(deleteOptionTaskSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.taskDefinitionOption.delete({
        where: { id: input.id },
      })

      return 'Success'
    }),
  delete: publicProcedure
    .input(deleteTaskSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.taskDefinition.delete({ where: { id: input.id } })

      return 'Success'
    }),
})
