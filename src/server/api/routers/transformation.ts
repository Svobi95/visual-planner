import {
  addInputToTransformationSchema,
  addOutputToTransformationSchema,
  createTransformationSchema,
  deleteTransformationSchema,
  getAllTransformationsInPlanSchema,
  getSingleTransformationSchema,
  removeInputFromTransformationSchema,
  removeOutputFromTransformationSchema,
  updateCoordinatesTransformationSchema,
  updateEntityToNewInputTransformationSchema,
  updateEntityToNewOutputTransformationSchema,
  updateInputFromTransformationSchema,
  updateNameTransformationSchema,
  updateNoteTransformationSchema,
  updateStationTransformationSchema,
} from '~/validation/transformation'
import { createTRPCRouter, publicProcedure } from '../trpc'
import { TRPCError } from '@trpc/server'
import {
  type PrismaClient,
  type TransformationDefinitionDigitalEntity,
  type TransformationDefinitionInput,
  type TransformationDefinitionOutput,
} from '@prisma/client'

export const transformationRouter = createTRPCRouter({
  getSingle: publicProcedure
    .input(getSingleTransformationSchema)
    .query(async ({ ctx, input }) => {
      const transformation =
        await ctx.db.transformationDefinition.findUniqueOrThrow({
          where: { id: input.id },
          include: {
            station: true,
            transformationDefinitionInputs: true,
            transformationDefinitionOutputs: true,
          },
        })

      return transformation
    }),
  getAllInProject: publicProcedure
    .input(getAllTransformationsInPlanSchema)
    .query(async ({ ctx, input }) => {
      const transformations = await ctx.db.transformationDefinition.findMany({
        where: { planDefinitionId: input.planId },
      })

      return transformations
    }),
  create: publicProcedure
    .input(createTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const newTransformation = await ctx.db.transformationDefinition.create({
        data: {
          id: input.id,
          name: input.name,
          xCoordinate: input.xCoordinate,
          yCoordinate: input.yCoordinate,
          planDefinitionId: input.planId,
          externalId: '',
        },
      })

      return newTransformation
    }),
  updateName: publicProcedure
    .input(updateNameTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation =
        await ctx.db.transformationDefinition.update({
          where: { id: input.id },
          data: {
            name: input.name,
          },
        })

      return updatedTransformation
    }),
  updateNote: publicProcedure
    .input(updateNoteTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation =
        await ctx.db.transformationDefinition.update({
          where: { id: input.id },
          data: {
            note: input.note,
          },
        })

      return updatedTransformation
    }),
  updateStation: publicProcedure
    .input(updateStationTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation =
        await ctx.db.transformationDefinition.update({
          where: { id: input.id },
          data: {
            stationId: input.stationId,
          },
        })

      return updatedTransformation
    }),
  updateCoordinates: publicProcedure
    .input(updateCoordinatesTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation =
        await ctx.db.transformationDefinition.update({
          where: { id: input.id },
          data: {
            xCoordinate: input.xCoordinate,
            yCoordinate: input.yCoordinate,
          },
        })

      return updatedTransformation
    }),

  addInput: publicProcedure
    .input(addInputToTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.inputEntityType === 'file' ||
        input.inputEntityType === 'form'
      ) {
        const unassignedEntity =
          await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
            where: { id: input.inputEntityId },
          })

        if (unassignedEntity) {
          // IF entity is unassigned, create assigned entity
          await ctx.db.transformationDefinitionDigitalEntity.create({
            data: {
              type: unassignedEntity.type,
              fileTypes: unassignedEntity.fileTypes ?? undefined,
              name: unassignedEntity.name,
              id: unassignedEntity.id,
              xCoordinate: unassignedEntity.xCoordinate,
              yCoordinate: unassignedEntity.yCoordinate,
            },
          })

          // create input for assigned entity
          await ctx.db.transformationDefinitionInput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.transformationId,
              transformationDefinitionDigitalEntityId: unassignedEntity.id,
            },
          })

          // remove entity from unassigned
          await ctx.db.planDefinitionUnassignedDigitalEntity.delete({
            where: { id: unassignedEntity.id },
          })

          return
        }

        const assignedEntity =
          await ctx.db.transformationDefinitionDigitalEntity.findUnique({
            where: { id: input.inputEntityId },
          })

        if (assignedEntity) {
          await ctx.db.transformationDefinitionInput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.transformationId,
              transformationDefinitionDigitalEntityId: assignedEntity.id,
            },
          })

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  addOutput: publicProcedure
    .input(addOutputToTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.outputEntityType === 'file' ||
        input.outputEntityType === 'form'
      ) {
        const unassignedEntity =
          await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
            where: { id: input.outputEntityId },
          })

        if (unassignedEntity) {
          // IF entity is unassigned, create assigned entity
          await ctx.db.transformationDefinitionDigitalEntity.create({
            data: {
              type: unassignedEntity.type,
              fileTypes: unassignedEntity.fileTypes ?? undefined,
              name: unassignedEntity.name,
              id: unassignedEntity.id,
              xCoordinate: unassignedEntity.xCoordinate,
              yCoordinate: unassignedEntity.yCoordinate,
            },
          })

          // create output for assigned entity
          await ctx.db.transformationDefinitionOutput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.transformationId,
              transformationDefinitionDigitalEntityId: unassignedEntity.id,
            },
          })

          // remove entity from unassigned
          await ctx.db.planDefinitionUnassignedDigitalEntity.delete({
            where: { id: unassignedEntity.id },
          })

          return
        }

        const assignedEntity =
          await ctx.db.transformationDefinitionDigitalEntity.findUnique({
            where: { id: input.outputEntityId },
          })

        if (assignedEntity) {
          await ctx.db.transformationDefinitionOutput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.transformationId,
              transformationDefinitionDigitalEntityId: assignedEntity.id,
            },
          })

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateInput: publicProcedure
    .input(updateInputFromTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (input.oldEntityType === 'file' || input.oldEntityType === 'form') {
        const transformationInput =
          await ctx.db.transformationDefinitionInput.findFirst({
            where: {
              transformationDefinitionDigitalEntityId: input.oldEntityId,
              transformationDefinitionId: input.transformationId,
            },
            include: {
              transformationDefinition: true,
              digitalEntity: {
                include: {
                  transformationDefinitionInputs: true,
                  transformationDefinitionOutputs: true,
                },
              },
            },
          })

        if (transformationInput && transformationInput.digitalEntity) {
          const planId =
            transformationInput.transformationDefinition.planDefinitionId
          const digitalEntity = transformationInput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          // if the old entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(digitalEntity, planId, ctx.db)

            await ctx.db.transformationDefinitionDigitalEntity.delete({
              where: { id: digitalEntity.id },
            })
          }

          const newEntityUnassigned =
            await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
              where: { id: input.newEntityId },
            })

          if (newEntityUnassigned) {
            // IF entity is unassigned, create assigned entity
            await ctx.db.transformationDefinitionDigitalEntity.create({
              data: {
                type: newEntityUnassigned.type,
                fileTypes: newEntityUnassigned.fileTypes ?? undefined,
                name: newEntityUnassigned.name,
                id: newEntityUnassigned.id,
                xCoordinate: newEntityUnassigned.xCoordinate,
                yCoordinate: newEntityUnassigned.yCoordinate,
              },
            })

            // remove entity from unassigned
            await ctx.db.planDefinitionUnassignedDigitalEntity.delete({
              where: { id: newEntityUnassigned.id },
            })
          }

          await ctx.db.transformationDefinitionInput.update({
            where: { id: transformationInput.id },
            data: {
              transformationDefinitionDigitalEntityId: input.newEntityId,
            },
          })

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateOutput: publicProcedure
    .input(updateInputFromTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (input.oldEntityType === 'file' || input.oldEntityType === 'form') {
        const transformationOutput =
          await ctx.db.transformationDefinitionOutput.findFirst({
            where: {
              transformationDefinitionDigitalEntityId: input.oldEntityId,
              transformationDefinitionId: input.transformationId,
            },
            include: {
              transformationDefinition: true,
              digitalEntity: {
                include: {
                  transformationDefinitionInputs: true,
                  transformationDefinitionOutputs: true,
                },
              },
            },
          })

        if (transformationOutput && transformationOutput.digitalEntity) {
          const planId =
            transformationOutput.transformationDefinition.planDefinitionId
          const digitalEntity = transformationOutput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          // if the old entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(digitalEntity, planId, ctx.db)

            await ctx.db.transformationDefinitionDigitalEntity.delete({
              where: { id: digitalEntity.id },
            })
          }

          const newEntityUnassigned =
            await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
              where: { id: input.newEntityId },
            })

          if (newEntityUnassigned) {
            // IF entity is unassigned, create assigned entity
            await ctx.db.transformationDefinitionDigitalEntity.create({
              data: {
                type: newEntityUnassigned.type,
                fileTypes: newEntityUnassigned.fileTypes ?? undefined,
                name: newEntityUnassigned.name,
                id: newEntityUnassigned.id,
                xCoordinate: newEntityUnassigned.xCoordinate,
                yCoordinate: newEntityUnassigned.yCoordinate,
              },
            })

            // remove entity from unassigned
            await ctx.db.planDefinitionUnassignedDigitalEntity.delete({
              where: { id: newEntityUnassigned.id },
            })
          }

          await ctx.db.transformationDefinitionOutput.update({
            where: { id: transformationOutput.id },
            data: {
              transformationDefinitionDigitalEntityId: input.newEntityId,
            },
          })

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateEntityToNewInput: publicProcedure
    .input(updateEntityToNewInputTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.inputEntityType === 'file' ||
        input.inputEntityType === 'form'
      ) {
        const transformationInput =
          await ctx.db.transformationDefinitionInput.findFirst({
            where: {
              transformationDefinitionDigitalEntityId: input.inputEntityId,
              transformationDefinitionId: input.oldTransformationId,
            },
          })

        if (transformationInput) {
          await ctx.db.transformationDefinitionInput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.newTransformationId,
              transformationDefinitionDigitalEntityId: input.inputEntityId,
            },
          })

          await ctx.db.transformationDefinitionInput.delete({
            where: { id: transformationInput.id },
          })

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateEntityToNewOutput: publicProcedure
    .input(updateEntityToNewOutputTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.outputEntityType === 'file' ||
        input.outputEntityType === 'form'
      ) {
        const transformationOutput =
          await ctx.db.transformationDefinitionOutput.findFirst({
            where: {
              transformationDefinitionDigitalEntityId: input.outputEntityId,
              transformationDefinitionId: input.oldTransformationId,
            },
          })

        if (transformationOutput) {
          await ctx.db.transformationDefinitionOutput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.newTransformationId,
              transformationDefinitionDigitalEntityId: input.outputEntityId,
            },
          })

          await ctx.db.transformationDefinitionOutput.delete({
            where: { id: transformationOutput.id },
          })

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  removeInput: publicProcedure
    .input(removeInputFromTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.inputEntityType === 'file' ||
        input.inputEntityType === 'form'
      ) {
        const transformationInput =
          await ctx.db.transformationDefinitionInput.findFirst({
            where: {
              transformationDefinitionDigitalEntityId: input.inputEntityId,
              transformationDefinitionId: input.transformationId,
            },
            include: {
              transformationDefinition: true,
              digitalEntity: {
                include: {
                  transformationDefinitionInputs: true,
                  transformationDefinitionOutputs: true,
                },
              },
            },
          })

        if (transformationInput && transformationInput.digitalEntity) {
          const planId =
            transformationInput.transformationDefinition.planDefinitionId
          const digitalEntity = transformationInput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          await ctx.db.transformationDefinitionInput.delete({
            where: { id: transformationInput.id },
          })

          // if the entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(digitalEntity, planId, ctx.db)

            await ctx.db.transformationDefinitionDigitalEntity.delete({
              where: { id: digitalEntity.id },
            })
          }

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  removeOuput: publicProcedure
    .input(removeOutputFromTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.outputEntityType === 'file' ||
        input.outputEntityType === 'form'
      ) {
        const transformationOutput =
          await ctx.db.transformationDefinitionOutput.findFirst({
            where: {
              transformationDefinitionDigitalEntityId: input.outputEntityId,
              transformationDefinitionId: input.transformationId,
            },
            include: {
              transformationDefinition: true,
              digitalEntity: {
                include: {
                  transformationDefinitionInputs: true,
                  transformationDefinitionOutputs: true,
                },
              },
            },
          })

        if (transformationOutput && transformationOutput.digitalEntity) {
          const planId =
            transformationOutput.transformationDefinition.planDefinitionId
          const digitalEntity = transformationOutput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          await ctx.db.transformationDefinitionOutput.delete({
            where: { id: transformationOutput.id },
          })

          // if the entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(digitalEntity, planId, ctx.db)

            await ctx.db.transformationDefinitionDigitalEntity.delete({
              where: { id: digitalEntity.id },
            })
          }

          return
        }
      }

      //TODO handle productionEntities

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  delete: publicProcedure
    .input(deleteTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const transformation = await ctx.db.transformationDefinition.findUnique({
        where: { id: input.id },
        include: {
          transformationDefinitionInputs: {
            include: {
              digitalEntity: {
                include: {
                  transformationDefinitionInputs: true,
                  transformationDefinitionOutputs: true,
                },
              },
            },
          },
          transformationDefinitionOutputs: {
            include: {
              digitalEntity: {
                include: {
                  transformationDefinitionInputs: true,
                  transformationDefinitionOutputs: true,
                },
              },
            },
          },
        },
      })

      if (!transformation) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      for (const transformationInput of transformation.transformationDefinitionInputs) {
        await deleteInputsEntities(
          transformationInput,
          transformation.id,
          transformation.planDefinitionId,
          ctx.db,
        )
      }

      for (const transformationOutput of transformation.transformationDefinitionOutputs) {
        await deleteOutputsEntities(
          transformationOutput,
          transformation.id,
          transformation.planDefinitionId,
          ctx.db,
        )
      }

      await ctx.db.transformationDefinition.delete({ where: { id: input.id } })

      return 'Success'
    }),
})

const deleteInputsEntities = async (
  input: TransformationDefinitionInput & {
    digitalEntity:
      | (TransformationDefinitionDigitalEntity & {
          transformationDefinitionInputs: TransformationDefinitionInput[]
          transformationDefinitionOutputs: TransformationDefinitionOutput[]
        })
      | null
  },
  deletedTransformationId: string,
  planId: string,
  db: PrismaClient,
) => {
  if (input.digitalEntity) {
    if (
      input.digitalEntity.transformationDefinitionInputs.find(
        (inpt) => inpt.transformationDefinitionId !== deletedTransformationId,
      )
    ) {
      return
    }

    if (
      input.digitalEntity.transformationDefinitionOutputs.find(
        (output) =>
          output.transformationDefinitionId !== deletedTransformationId,
      )
    ) {
      return
    }

    await createUnassignedEntity(input.digitalEntity, planId, db)

    await db.transformationDefinitionDigitalEntity.delete({
      where: { id: input.digitalEntity.id },
    })
  }
}

const deleteOutputsEntities = async (
  output: TransformationDefinitionInput & {
    digitalEntity:
      | (TransformationDefinitionDigitalEntity & {
          transformationDefinitionInputs: TransformationDefinitionInput[]
          transformationDefinitionOutputs: TransformationDefinitionOutput[]
        })
      | null
  },
  deletedTransformationId: string,
  planId: string,
  db: PrismaClient,
) => {
  if (output.digitalEntity) {
    if (
      output.digitalEntity.transformationDefinitionInputs.find(
        (inpt) => inpt.transformationDefinitionId !== deletedTransformationId,
      )
    ) {
      return
    }

    if (
      output.digitalEntity.transformationDefinitionOutputs.find(
        (otpt) => otpt.transformationDefinitionId !== deletedTransformationId,
      )
    ) {
      return
    }

    await createUnassignedEntity(output.digitalEntity, planId, db)

    await db.transformationDefinitionDigitalEntity.delete({
      where: { id: output.digitalEntity.id },
    })
  }
}

const createUnassignedEntity = async (
  digitalEntity: TransformationDefinitionDigitalEntity,
  planId: string,
  db: PrismaClient,
) => {
  await db.planDefinitionUnassignedDigitalEntity.create({
    data: {
      id: digitalEntity.id,
      type: digitalEntity.type,
      name: digitalEntity.name,
      planId: planId,
      xCoordinate: digitalEntity.xCoordinate,
      yCoordinate: digitalEntity.yCoordinate,
      fileTypes: digitalEntity.fileTypes ?? undefined,
    },
  })
}
