import {
  addUnassignedEntityToPlanSchema,
  createFromExistingPlanSchema,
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
import {
  type DigitalEntityFormField,
  type PlanDefinition,
  type UnassignedDigitalEntity,
  type PrismaClient,
} from '@prisma/client'
import { type TransformationWithInputsAndOutputs } from '~/types/types'

export const planRouter = createTRPCRouter({
  getSingle: publicProcedure
    .input(getSinglePlanSchema)
    .query(async ({ ctx, input }) => {
      const plan = await ctx.db.planDefinition.findUniqueOrThrow({
        where: { id: input.id },
        include: {
          planDefinitionUnassignedDigitalEntities: true,
          transformationDefinitions: {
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
              transformationDefinitionTasks: {
                include: {
                  taskDefinitionOptions: true,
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
          transformationDefinitions: {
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
              transformationDefinitionTasks: {
                include: {
                  taskDefinitionOptions: true,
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
  getAll: publicProcedure.query(async ({ ctx }) => {
    const plans = await ctx.db.planDefinition.findMany()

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
  createFromExisting: publicProcedure
    .input(createFromExistingPlanSchema)
    .mutation(async ({ ctx, input }) => {
      const existingPlan = await ctx.db.planDefinition.findUnique({
        where: { id: input.planId },
        include: {
          transformationDefinitions: {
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
              transformationDefinitionTasks: {
                include: {
                  taskDefinitionOptions: true,
                },
              },
              digitalEntityFormFields: true,
            },
          },
          planDefinitionUnassignedDigitalEntities: {
            include: {
              digitalEntityFormFields: true,
            },
          },
        },
      })

      if (!existingPlan) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      return copyExistingPlan(existingPlan, input.projectId, ctx.db)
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
      await ctx.db.unassignedDigitalEntity.create({
        data: {
          id: input.entityId,
          type: input.entityType,
          name: input.entityName,
          planId: input.planId,
          transformationTemplateId: input.transformationTemplateId,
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
          await ctx.db.unassignedDigitalEntity.findUnique({
            where: { id: input.id },
          })

        if (unassignedEntity) {
          const updatedEntity = await ctx.db.unassignedDigitalEntity.update({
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

const copyExistingPlan = async (
  existingPlan: PlanDefinition & {
    planDefinitionUnassignedDigitalEntities: (UnassignedDigitalEntity & {
      digitalEntityFormFields: DigitalEntityFormField[]
    })[]
    transformationDefinitions: TransformationWithInputsAndOutputs[]
  },
  projectId: string,
  db: PrismaClient,
) => {
  const newPlan = await db.planDefinition.create({
    data: {
      name: `${existingPlan.name} - copy`,
      projectId: projectId,
    },
  })

  // One entity can be assigned to multiple transformation inputs or outpus
  // so we create a map of already duplicated entities from existing plan
  // and assign id of the new duplicated entity
  const addedEntitiesIds: Record<string, string> = {}

  // Copy unassigned entites
  for (const unassignedEntity of existingPlan.planDefinitionUnassignedDigitalEntities) {
    const newUnassignedEntity = await db.unassignedDigitalEntity.create({
      data: {
        type: unassignedEntity.type,
        name: unassignedEntity.name,
        planId: newPlan.id,
        xCoordinate: unassignedEntity.xCoordinate,
        yCoordinate: unassignedEntity.yCoordinate,
        fileTypes: unassignedEntity.fileTypes ?? undefined,
        fileDescription: unassignedEntity.fileDescription,
      },
    })
    addedEntitiesIds[unassignedEntity.id] = newUnassignedEntity.id
    for (const formField of unassignedEntity.digitalEntityFormFields) {
      await db.digitalEntityFormField.create({
        data: {
          type: formField.type,
          descriptionValue: formField.descriptionValue,
          isMultipleSelect: formField.isMultipleSelect,
          name: formField.name,
          options: formField.options ?? undefined,
          order: formField.order,
          placeholder: formField.placeholder,
          unassignedDigitalEntityId: newUnassignedEntity.id,
        },
      })
    }
  }

  const newIdsMap: Record<string, string> = {}

  for (const transformationDefinition of existingPlan.transformationDefinitions) {
    const newTranformation = await db.transformationDefinition.create({
      data: {
        name: transformationDefinition.name,
        note: transformationDefinition.note,
        planDefinitionId: newPlan.id,
        stationId: transformationDefinition.stationId,
        xCoordinate: transformationDefinition.xCoordinate,
        yCoordinate: transformationDefinition.yCoordinate,
        externalId: transformationDefinition.externalId,
      },
    })
    newIdsMap[transformationDefinition.id] = newTranformation.id
  }

  for (const transformationDefinition of existingPlan.transformationDefinitions) {
    const newId = newIdsMap[transformationDefinition.id]

    if (!newId) {
      throw new TRPCError({ code: 'NOT_FOUND' })
    }

    // Copy transformation form fields
    if (transformationDefinition.digitalEntityFormFields) {
      for (const formField of transformationDefinition.digitalEntityFormFields) {
        await db.digitalEntityFormField.create({
          data: {
            type: formField.type,
            descriptionValue: formField.descriptionValue,
            isMultipleSelect: formField.isMultipleSelect,
            name: formField.name,
            options: formField.options ?? undefined,
            order: formField.order,
            placeholder: formField.placeholder,
            transformationDefinitionId: newId,
          },
        })
      }
    }

    // Copy transformation tasks
    for (const task of transformationDefinition.transformationDefinitionTasks) {
      const newTask = await db.taskDefinition.create({
        data: {
          title: task.title,
          description: task.description,
          transformationDefinitionId: newId,
          type: task.type,
          createdAt: task.createdAt,
        },
      })

      for (const taskOption of task.taskDefinitionOptions) {
        await db.taskDefinitionOption.create({
          data: {
            title: taskOption.title,
            createdAt: taskOption.createdAt,
            taskDefinitionId: newTask.id,
          },
        })
      }
    }

    // Copy transformation inputs
    for (const input of transformationDefinition.transformationDefinitionInputs) {
      if (input.digitalEntity) {
        let newEntityId
        if (!addedEntitiesIds[input.digitalEntity.id]) {
          const newEntity =
            await db.transformationDefinitionDigitalEntity.create({
              data: {
                type: input.digitalEntity.type,
                name: input.digitalEntity.name,
                xCoordinate: input.digitalEntity.xCoordinate,
                yCoordinate: input.digitalEntity.yCoordinate,
                fileTypes: input.digitalEntity.fileTypes ?? undefined,
                fileDescription: input.digitalEntity.fileDescription,
              },
            })

          for (const formField of input.digitalEntity.digitalEntityFormFields) {
            await db.digitalEntityFormField.create({
              data: {
                type: formField.type,
                descriptionValue: formField.descriptionValue,
                isMultipleSelect: formField.isMultipleSelect,
                name: formField.name,
                options: formField.options ?? undefined,
                order: formField.order,
                placeholder: formField.placeholder,
                transformationDefinitionDigitalEntityId: newEntity.id,
              },
            })
          }

          addedEntitiesIds[input.digitalEntity.id] = newEntity.id
          newEntityId = newEntity.id
        } else {
          newEntityId = addedEntitiesIds[input.digitalEntity.id]
        }

        await db.transformationDefinitionInput.create({
          data: {
            type: input.type,
            transformationDefinitionId: newId,
            transformationDefinitionDigitalEntityId: newEntityId,
          },
        })
      } else if (input.connectedTransformationDefinitionId) {
        await db.transformationDefinitionInput.create({
          data: {
            type: 'TransformationConnection',
            transformationDefinitionId: newId,
            connectedTransformationDefinitionId:
              newIdsMap[input.connectedTransformationDefinitionId],
          },
        })
      }
    }

    // Copy transformation outuputs
    for (const output of transformationDefinition.transformationDefinitionOutputs) {
      if (output.digitalEntity) {
        let newEntityId
        if (!addedEntitiesIds[output.digitalEntity.id]) {
          const newEntity =
            await db.transformationDefinitionDigitalEntity.create({
              data: {
                type: output.digitalEntity.type,
                name: output.digitalEntity.name,
                xCoordinate: output.digitalEntity.xCoordinate,
                yCoordinate: output.digitalEntity.yCoordinate,
                fileTypes: output.digitalEntity.fileTypes ?? undefined,
                fileDescription: output.digitalEntity.fileDescription,
              },
            })

          for (const formField of output.digitalEntity
            .digitalEntityFormFields) {
            await db.digitalEntityFormField.create({
              data: {
                type: formField.type,
                descriptionValue: formField.descriptionValue,
                isMultipleSelect: formField.isMultipleSelect,
                name: formField.name,
                options: formField.options ?? undefined,
                order: formField.order,
                placeholder: formField.placeholder,
                transformationDefinitionDigitalEntityId: newEntity.id,
              },
            })
          }

          addedEntitiesIds[output.digitalEntity.id] = newEntity.id
          newEntityId = newEntity.id
        } else {
          newEntityId = addedEntitiesIds[output.digitalEntity.id]
        }

        await db.transformationDefinitionOutput.create({
          data: {
            type: output.type,
            transformationDefinitionId: newId,
            transformationDefinitionDigitalEntityId: newEntityId,
          },
        })
      } else if (output.connectedTransformationDefinitionId) {
        await db.transformationDefinitionOutput.create({
          data: {
            type: 'TransformationConnection',
            transformationDefinitionId: newId,
            connectedTransformationDefinitionId:
              newIdsMap[output.connectedTransformationDefinitionId],
          },
        })
      }
    }
  }

  return newPlan
}
