import {
  createPlanSchema,
  deletePlanSchema,
  getAllPlansInProjectSchema,
  getSinglePlanSchema,
  updatePlanSchema,
} from '~/validation/plan'
import { createTRPCRouter, publicProcedure } from '../trpc'

export const planRouter = createTRPCRouter({
  getSingle: publicProcedure
    .input(getSinglePlanSchema)
    .query(async ({ ctx, input }) => {
      const plan = await ctx.db.planDefinition.findUniqueOrThrow({
        where: { id: input.id },
      })

      return plan
    }),
  getAllInProject: publicProcedure
    .input(getAllPlansInProjectSchema)
    .query(async ({ ctx, input }) => {
      const plans = await ctx.db.planDefinition.findMany({
        where: { projectId: input.projectId },
      })

      return plans
    }),
  create: publicProcedure
    .input(createPlanSchema)
    .mutation(async ({ ctx, input }) => {
      const newPlan = await ctx.db.planDefinition.create({
        data: {
          name: input.name,
          projectId: input.projectId,
        },
      })

      return newPlan
    }),
  update: publicProcedure
    .input(updatePlanSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedPlan = await ctx.db.planDefinition.update({
        where: { id: input.id },
        data: {
          name: input.name,
          lastEditedAt: new Date(),
        },
      })

      return updatedPlan
    }),

  delete: publicProcedure
    .input(deletePlanSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.planDefinition.delete({ where: { id: input.id } })

      return 'Success'
    }),
})
