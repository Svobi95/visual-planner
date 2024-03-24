import {
  addUnassignedEntityToPlanSchema,
  createPlanSchema,
  deletePlanSchema,
  getAllPlansInProjectSchema,
  getSinglePlanSchema,
  updateCoordinatesOfEntitySchema,
  updatePlanSchema,
} from '~/validation/plan'
import { createTRPCRouter, publicProcedure } from '../trpc'
import { TRPCError } from '@trpc/server'
import { createDownloadObjectFromPlan } from '~/utils/plan-utils'

export const planRouter = createTRPCRouter({
  getSingle: publicProcedure
    .input(getSinglePlanSchema)
    .query(async ({ ctx, input }) => {
      const plan = await ctx.db.planDefinition.findUniqueOrThrow({
        where: { id: input.id },
        include: {
          planDefinitionUnassignedDigitalEntities: true,
          transformationDefintions: {
            include: {
              transformationDefinitionInputs: {
                include: {
                  digitalEntity: {
                    include: {
                      digitalEntityFormFields: true,
                    },
                  },
                },
              },
              transformationDefinitionOutputs: {
                include: {
                  digitalEntity: {
                    include: {
                      digitalEntityFormFields: true,
                    },
                  },
                },
              },
            },
          },
        },
      })

      return plan
    }),
  download: publicProcedure
    .input(getSinglePlanSchema)
    .mutation(async ({ ctx, input }) => {
      const plan = await ctx.db.planDefinition.findUniqueOrThrow({
        where: { id: input.id },
        include: {
          planDefinitionUnassignedDigitalEntities: true,
          transformationDefintions: {
            include: {
              transformationDefinitionInputs: {
                include: {
                  digitalEntity: {
                    include: {
                      digitalEntityFormFields: true,
                    },
                  },
                },
              },
              transformationDefinitionOutputs: {
                include: {
                  digitalEntity: {
                    include: {
                      digitalEntityFormFields: true,
                    },
                  },
                },
              },
            },
          },
        },
      })

      return createDownloadObjectFromPlan(plan)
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

  addUnassignedEntity: publicProcedure
    .input(addUnassignedEntityToPlanSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.planDefinitionUnassignedDigitalEntity.create({
        data: {
          id: input.entityId,
          type: input.entityType,
          name: input.entityName,
          planId: input.planId,
          xCoordinate: input.entityXCoordinate,
          yCoordinate: input.entityYCoordinate,
          fileTypes: '',
        },
      })

      return
    }),
  updateCoordinatesOfEntity: publicProcedure
    .input(updateCoordinatesOfEntitySchema)
    .mutation(async ({ ctx, input }) => {
      if (input.entityType === 'file' || input.entityType === 'form') {
        const unassignedEntity =
          await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
            where: { id: input.id },
          })

        if (unassignedEntity) {
          const updatedEntity =
            await ctx.db.planDefinitionUnassignedDigitalEntity.update({
              where: { id: input.id },
              data: {
                xCoordinate: input.xCoordinate,
                yCoordinate: input.yCoordinate,
              },
            })

          return updatedEntity
        }

        const assignedEntity =
          await ctx.db.transformationDefinitionDigitalEntity.findUnique({
            where: { id: input.id },
          })

        if (assignedEntity) {
          const updatedEntity =
            await ctx.db.transformationDefinitionDigitalEntity.update({
              where: { id: input.id },
              data: {
                xCoordinate: input.xCoordinate,
                yCoordinate: input.yCoordinate,
              },
            })

          return updatedEntity
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),
  delete: publicProcedure
    .input(deletePlanSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.planDefinition.delete({ where: { id: input.id } })

      return 'Success'
    }),
})
