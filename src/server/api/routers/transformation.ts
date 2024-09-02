import {
  addInputToTransformationSchema,
  addOutputToTransformationSchema,
  changeConnectedTransformationInputToEntityTransformationSchema,
  changeConnectedTransformationInputTransformationSchema,
  changeConnectedTransformationOutputToEntityTransformationSchema,
  changeConnectedTransformationOutputTransformationSchema,
  connectTransformationsTransformationSchema,
  copyTransformationSchema,
  createFromTemplateTransformationSchema,
  createTransformationSchema,
  deleteTransformationSchema,
  getAllTransformationsInPlanSchema,
  getSingleTransformationSchema,
  removeInputFromTransformationSchema,
  removeOutputFromTransformationSchema,
  removeTransformationConnectionTransformationSchema,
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
  type TransformationTemplate,
  type PrismaClient,
  type TransformationDefinitionDigitalEntity,
  type TransformationDefinitionInput,
  type TransformationDefinitionOutput,
  type TransformationDefinition,
} from '@prisma/client'
import { type TransformationWithInputsAndOutputs } from '../../../types/types'
import { v4 as uuidv4 } from 'uuid'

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
            transformationDefinitionTasks: {
              include: {
                taskDefinitionOptions: true,
              },
            },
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
          transformationTemplateId: input.transformationTemplateId,
          externalId: '',
        },
      })

      return newTransformation
    }),
  copy: publicProcedure
    .input(copyTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const copiedTransformation =
        await ctx.db.transformationDefinition.findUnique({
          where: { id: input.copiedId },
          include: {
            digitalEntityFormFields: true,
            transformationDefinitionTasks: {
              include: {
                taskDefinitionOptions: true,
              },
            },
          },
        })

      if (!copiedTransformation) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      const newTransformation = await ctx.db.transformationDefinition.create({
        data: {
          id: input.newId,
          name: `${copiedTransformation.name} - copy`,
          xCoordinate: input.xCoordinate,
          yCoordinate: input.yCoordinate,
          planDefinitionId: copiedTransformation.planDefinitionId,
          transformationTemplateId:
            copiedTransformation.transformationTemplateId,
          externalId: '',
          note: copiedTransformation.note,
          stationId: copiedTransformation.stationId,
        },
      })

      for (const formField of copiedTransformation.digitalEntityFormFields) {
        await ctx.db.digitalEntityFormField.create({
          data: {
            id: uuidv4(),
            type: formField.type,
            descriptionValue: formField.descriptionValue,
            isMultipleSelect: formField.isMultipleSelect,
            name: formField.name,
            options: formField.options ?? undefined,
            order: formField.order,
            placeholder: formField.placeholder,
            transformationDefinitionId: newTransformation.id,
          },
        })
      }

      for (const task of copiedTransformation.transformationDefinitionTasks) {
        const newTask = await ctx.db.taskDefinition.create({
          data: {
            id: uuidv4(),
            title: task.title,
            transformationDefinitionId: newTransformation.id,
            description: task.description,
            type: task.type,
            createdAt: new Date(),
          },
        })

        for (const taskOption of task.taskDefinitionOptions) {
          await ctx.db.taskDefinitionOption.create({
            data: {
              taskDefinitionId: newTask.id,
              title: taskOption.title,
              createdAt: new Date(),
            },
          })
        }
      }

      return newTransformation
    }),

  createFromTemplate: publicProcedure
    .input(createFromTemplateTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const template = await ctx.db.transformationTemplate.findUniqueOrThrow({
        where: { id: input.transformationTemplateId },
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
        },
      })

      const result = addTransformationTemplateToPlan(
        template,
        input.planId,
        input.xCoordinate,
        input.yCoordinate,
        ctx.db,
      )

      return result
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

  connectTransformations: publicProcedure
    .input(connectTransformationsTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const inputTransformation =
        await ctx.db.transformationDefinition.findUnique({
          where: { id: input.inputTransformationId },
        })
      const outputTransformation =
        await ctx.db.transformationDefinition.findUnique({
          where: { id: input.outputTransformationId },
        })

      if (!inputTransformation || !outputTransformation) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      // create input for input transformation
      await ctx.db.transformationDefinitionInput.create({
        data: {
          type: 'TransformationConnection',
          transformationDefinitionId: input.inputTransformationId,
          connectedTransformationDefinitionId: input.outputTransformationId,
        },
      })

      // create output for output trnasformation
      await ctx.db.transformationDefinitionOutput.create({
        data: {
          type: 'TransformationConnection',
          transformationDefinitionId: input.outputTransformationId,
          connectedTransformationDefinitionId: input.inputTransformationId,
        },
      })

      return
    }),

  changeConnectedTransformationOutput: publicProcedure
    .input(changeConnectedTransformationOutputTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.$transaction(async () => {
        if (input.oldOutputType === 'transformation') {
          const outputTransformation =
            await ctx.db.transformationDefinitionOutput.findFirst({
              where: {
                transformationDefinitionId: input.inputTransformationId,
                connectedTransformationDefinitionId: input.oldOutputId,
              },
            })

          const inputTransformation =
            await ctx.db.transformationDefinitionInput.findFirst({
              where: {
                transformationDefinitionId: input.oldOutputId,
                connectedTransformationDefinitionId:
                  input.inputTransformationId,
              },
            })

          if (!inputTransformation || !outputTransformation) {
            throw new TRPCError({ code: 'NOT_FOUND' })
          }

          await ctx.db.transformationDefinitionInput.delete({
            where: { id: inputTransformation.id },
          })

          // create input for input transformation
          await ctx.db.transformationDefinitionInput.create({
            data: {
              type: 'TransformationConnection',
              transformationDefinitionId: input.newOutputTransformationId,
              connectedTransformationDefinitionId: input.inputTransformationId,
            },
          })

          await ctx.db.transformationDefinitionOutput.update({
            where: { id: outputTransformation.id },
            data: {
              connectedTransformationDefinitionId:
                input.newOutputTransformationId,
              transformationDefinitionDigitalEntityId: null,
            },
          })
        } else {
          const transformationOutput =
            await ctx.db.transformationDefinitionOutput.findFirst({
              where: {
                transformationDefinitionDigitalEntityId: input.oldOutputId,
                transformationDefinitionId: input.inputTransformationId,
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
            const transformationTemplateId =
              transformationOutput.transformationDefinition
                .transformationTemplateId
            const digitalEntity = transformationOutput.digitalEntity
            const numberOfEnityConnections =
              (digitalEntity.transformationDefinitionInputs.length || 0) +
              (digitalEntity.transformationDefinitionOutputs.length || 0)

            // if the old entity was connected only to this transformation, it becomes unassigned
            if (numberOfEnityConnections === 1) {
              await createUnassignedEntity(
                digitalEntity,
                planId,
                transformationTemplateId,
                ctx.db,
              )

              await ctx.db.transformationDefinitionDigitalEntity.delete({
                where: { id: digitalEntity.id },
              })
            }

            await ctx.db.transformationDefinitionOutput.update({
              where: { id: transformationOutput.id },
              data: {
                type: 'TransformationConnection',
                connectedTransformationDefinitionId:
                  input.newOutputTransformationId,
                transformationDefinitionDigitalEntityId: null,
              },
            })

            await ctx.db.transformationDefinitionInput.create({
              data: {
                type: 'TransformationConnection',
                transformationDefinitionId: input.newOutputTransformationId,
                connectedTransformationDefinitionId:
                  input.inputTransformationId,
                transformationDefinitionDigitalEntityId: null,
              },
            })
          }
        }
      })
      return
    }),
  changeConnectedTransformationOutputToEntity: publicProcedure
    .input(changeConnectedTransformationOutputToEntityTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.$transaction(async () => {
        const outputTransformation =
          await ctx.db.transformationDefinitionOutput.findFirst({
            where: {
              transformationDefinitionId: input.transformationId,
              connectedTransformationDefinitionId: input.oldTransformationId,
            },
          })

        const inputTransformation =
          await ctx.db.transformationDefinitionInput.findFirst({
            where: {
              transformationDefinitionId: input.oldTransformationId,
              connectedTransformationDefinitionId: input.transformationId,
            },
          })

        if (!inputTransformation || !outputTransformation) {
          throw new TRPCError({ code: 'NOT_FOUND' })
        }

        await ctx.db.transformationDefinitionInput.delete({
          where: { id: inputTransformation.id },
        })

        const unassignedEntity =
          await ctx.db.unassignedDigitalEntity.findUnique({
            where: { id: input.newEntityId },
          })

        if (unassignedEntity) {
          // IF entity is unassigned, create assigned entity
          await createAssignedEntity(unassignedEntity, ctx.db)

          // remove entity from unassigned
          await ctx.db.unassignedDigitalEntity.delete({
            where: { id: unassignedEntity.id },
          })
        }

        await ctx.db.transformationDefinitionOutput.update({
          where: { id: outputTransformation.id },
          data: {
            type: 'Digital',
            transformationDefinitionId: input.transformationId,
            transformationDefinitionDigitalEntityId: input.newEntityId,
            connectedTransformationDefinitionId: null,
          },
        })
      })
      return
    }),

  changeConnectedTransformationInput: publicProcedure
    .input(changeConnectedTransformationInputTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.$transaction(async () => {
        if (input.oldInputType === 'transformation') {
          const inputTransformation =
            await ctx.db.transformationDefinitionInput.findFirst({
              where: {
                transformationDefinitionId: input.outputTransformationId,
                connectedTransformationDefinitionId: input.oldInputId,
              },
            })

          const outputTransformation =
            await ctx.db.transformationDefinitionOutput.findFirst({
              where: {
                transformationDefinitionId: input.oldInputId,
                connectedTransformationDefinitionId:
                  input.outputTransformationId,
              },
            })

          if (!inputTransformation || !outputTransformation) {
            throw new TRPCError({ code: 'NOT_FOUND' })
          }

          await ctx.db.transformationDefinitionOutput.delete({
            where: { id: outputTransformation.id },
          })

          await ctx.db.transformationDefinitionOutput.create({
            data: {
              type: 'TransformationConnection',
              transformationDefinitionId: input.newInputTransformationId,
              connectedTransformationDefinitionId: input.outputTransformationId,
            },
          })

          await ctx.db.transformationDefinitionInput.update({
            where: { id: inputTransformation.id },
            data: {
              transformationDefinitionDigitalEntityId: null,
              connectedTransformationDefinitionId:
                input.newInputTransformationId,
            },
          })
        } else {
          const transformationInput =
            await ctx.db.transformationDefinitionInput.findFirst({
              where: {
                transformationDefinitionDigitalEntityId: input.oldInputId,
                transformationDefinitionId: input.outputTransformationId,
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
            const transformationTemplateId =
              transformationInput.transformationDefinition
                .transformationTemplateId
            const digitalEntity = transformationInput.digitalEntity
            const numberOfEnityConnections =
              (digitalEntity.transformationDefinitionInputs.length || 0) +
              (digitalEntity.transformationDefinitionOutputs.length || 0)

            // if the old entity was connected only to this transformation, it becomes unassigned
            if (numberOfEnityConnections === 1) {
              await createUnassignedEntity(
                digitalEntity,
                planId,
                transformationTemplateId,
                ctx.db,
              )

              await ctx.db.transformationDefinitionDigitalEntity.delete({
                where: { id: digitalEntity.id },
              })
            }

            await ctx.db.transformationDefinitionInput.update({
              where: { id: transformationInput.id },
              data: {
                type: 'TransformationConnection',
                transformationDefinitionDigitalEntityId: null,
                connectedTransformationDefinitionId:
                  input.newInputTransformationId,
              },
            })

            await ctx.db.transformationDefinitionOutput.create({
              data: {
                type: 'TransformationConnection',
                transformationDefinitionId: input.newInputTransformationId,
                connectedTransformationDefinitionId:
                  input.outputTransformationId,
                transformationDefinitionDigitalEntityId: null,
              },
            })
          }
        }
      })

      return
    }),

  changeConnectedTransformationInputToEntity: publicProcedure
    .input(changeConnectedTransformationInputToEntityTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.$transaction(async () => {
        const inputTransformation =
          await ctx.db.transformationDefinitionInput.findFirst({
            where: {
              transformationDefinitionId: input.transformationId,
              connectedTransformationDefinitionId: input.oldTransformationId,
            },
          })

        const outputTransformation =
          await ctx.db.transformationDefinitionOutput.findFirst({
            where: {
              transformationDefinitionId: input.oldTransformationId,
              connectedTransformationDefinitionId: input.transformationId,
            },
          })

        if (!inputTransformation || !outputTransformation) {
          throw new TRPCError({ code: 'NOT_FOUND' })
        }

        await ctx.db.transformationDefinitionOutput.delete({
          where: { id: outputTransformation.id },
        })

        const unassignedEntity =
          await ctx.db.unassignedDigitalEntity.findUnique({
            where: { id: input.newEntityId },
          })

        if (unassignedEntity) {
          // IF entity is unassigned, create assigned entity
          await createAssignedEntity(unassignedEntity, ctx.db)

          // remove entity from unassigned
          await ctx.db.unassignedDigitalEntity.delete({
            where: { id: unassignedEntity.id },
          })
        }

        // create input for assigned entity
        await ctx.db.transformationDefinitionInput.update({
          where: { id: inputTransformation.id },
          data: {
            type: 'Digital',
            transformationDefinitionId: input.transformationId,
            transformationDefinitionDigitalEntityId: input.newEntityId,
            connectedTransformationDefinitionId: null,
          },
        })
      })

      return
    }),

  removeTransformationConnection: publicProcedure
    .input(removeTransformationConnectionTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      const inputTransformation =
        await ctx.db.transformationDefinitionInput.findFirst({
          where: {
            transformationDefinitionId: input.inputTransformationId,
            connectedTransformationDefinitionId: input.outputTransformationId,
          },
        })
      const outputTransformation =
        await ctx.db.transformationDefinitionOutput.findFirst({
          where: {
            transformationDefinitionId: input.outputTransformationId,
            connectedTransformationDefinitionId: input.inputTransformationId,
          },
        })

      if (!inputTransformation || !outputTransformation) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      await ctx.db.transformationDefinitionInput.delete({
        where: {
          id: inputTransformation.id,
        },
      })

      await ctx.db.transformationDefinitionOutput.delete({
        where: {
          id: outputTransformation.id,
        },
      })

      return
    }),

  addInput: publicProcedure
    .input(addInputToTransformationSchema)
    .mutation(async ({ ctx, input }) => {
      if (
        input.inputEntityType === 'file' ||
        input.inputEntityType === 'form'
      ) {
        const unassignedEntity =
          await ctx.db.unassignedDigitalEntity.findUnique({
            where: { id: input.inputEntityId },
          })

        if (unassignedEntity) {
          // IF entity is unassigned, create assigned entity
          await createAssignedEntity(unassignedEntity, ctx.db)

          // create input for assigned entity
          await ctx.db.transformationDefinitionInput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.transformationId,
              transformationDefinitionDigitalEntityId: unassignedEntity.id,
            },
          })

          // remove entity from unassigned
          await ctx.db.unassignedDigitalEntity.delete({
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
          await ctx.db.unassignedDigitalEntity.findUnique({
            where: { id: input.outputEntityId },
          })

        if (unassignedEntity) {
          // IF entity is unassigned, create assigned entity
          await createAssignedEntity(unassignedEntity, ctx.db)

          // create output for assigned entity
          await ctx.db.transformationDefinitionOutput.create({
            data: {
              type: 'Digital',
              transformationDefinitionId: input.transformationId,
              transformationDefinitionDigitalEntityId: unassignedEntity.id,
            },
          })

          // remove entity from unassigned
          await ctx.db.unassignedDigitalEntity.delete({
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
          const transformationTemplateId =
            transformationInput.transformationDefinition
              .transformationTemplateId
          const digitalEntity = transformationInput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          // if the old entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(
              digitalEntity,
              planId,
              transformationTemplateId,
              ctx.db,
            )

            await ctx.db.transformationDefinitionDigitalEntity.delete({
              where: { id: digitalEntity.id },
            })
          }

          const newEntityUnassigned =
            await ctx.db.unassignedDigitalEntity.findUnique({
              where: { id: input.newEntityId },
            })

          if (newEntityUnassigned) {
            // IF entity is unassigned, create assigned entity
            await createAssignedEntity(newEntityUnassigned, ctx.db)

            // remove entity from unassigned
            await ctx.db.unassignedDigitalEntity.delete({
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
          const transformationTemplateId =
            transformationOutput.transformationDefinition
              .transformationTemplateId
          const digitalEntity = transformationOutput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          // if the old entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(
              digitalEntity,
              planId,
              transformationTemplateId,
              ctx.db,
            )

            await ctx.db.transformationDefinitionDigitalEntity.delete({
              where: { id: digitalEntity.id },
            })
          }

          const newEntityUnassigned =
            await ctx.db.unassignedDigitalEntity.findUnique({
              where: { id: input.newEntityId },
            })

          if (newEntityUnassigned) {
            // IF entity is unassigned, create assigned entity
            await createAssignedEntity(newEntityUnassigned, ctx.db)

            // remove entity from unassigned
            await ctx.db.unassignedDigitalEntity.delete({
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
          const transformationTemplateId =
            transformationInput.transformationDefinition
              .transformationTemplateId
          const digitalEntity = transformationInput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          await ctx.db.transformationDefinitionInput.delete({
            where: { id: transformationInput.id },
          })

          // if the entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(
              digitalEntity,
              planId,
              transformationTemplateId,
              ctx.db,
            )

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
          const transformationTemplateId =
            transformationOutput.transformationDefinition
              .transformationTemplateId
          const digitalEntity = transformationOutput.digitalEntity
          const numberOfEnityConnections =
            (digitalEntity.transformationDefinitionInputs.length || 0) +
            (digitalEntity.transformationDefinitionOutputs.length || 0)

          await ctx.db.transformationDefinitionOutput.delete({
            where: { id: transformationOutput.id },
          })

          // if the entity was connected only to this transformation, it becomes unassigned
          if (numberOfEnityConnections === 1) {
            await createUnassignedEntity(
              digitalEntity,
              planId,
              transformationTemplateId,
              ctx.db,
            )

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
          transformation.transformationTemplateId,
          ctx.db,
        )

        if (transformationInput.connectedTransformationDefinitionId) {
          const connectedOutput =
            await ctx.db.transformationDefinitionOutput.findFirst({
              where: {
                connectedTransformationDefinitionId: transformation.id,
                transformationDefinitionId:
                  transformationInput.connectedTransformationDefinitionId,
              },
            })

          if (connectedOutput) {
            await ctx.db.transformationDefinitionOutput.delete({
              where: { id: connectedOutput.id },
            })
          }
        }
      }

      for (const transformationOutput of transformation.transformationDefinitionOutputs) {
        await deleteOutputsEntities(
          transformationOutput,
          transformation.id,
          transformation.planDefinitionId,
          transformation.transformationTemplateId,
          ctx.db,
        )

        if (transformationOutput.connectedTransformationDefinitionId) {
          const connectedInput =
            await ctx.db.transformationDefinitionInput.findFirst({
              where: {
                connectedTransformationDefinitionId: transformation.id,
                transformationDefinitionId:
                  transformationOutput.connectedTransformationDefinitionId,
              },
            })

          if (connectedInput) {
            await ctx.db.transformationDefinitionInput.delete({
              where: { id: connectedInput.id },
            })
          }
        }
      }

      await ctx.db.transformationDefinition.delete({
        where: { id: input.id },
      })

      return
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
  planId: string | null,
  transformationTemplateId: string | null,
  db: PrismaClient,
) => {
  if (input.type === 'Digital' && input.digitalEntity) {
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

    await createUnassignedEntity(
      input.digitalEntity,
      planId,
      transformationTemplateId,
      db,
    )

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
  planId: string | null,
  transformationTemplateId: string | null,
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

    await createUnassignedEntity(
      output.digitalEntity,
      planId,
      transformationTemplateId,
      db,
    )

    await db.transformationDefinitionDigitalEntity.delete({
      where: { id: output.digitalEntity.id },
    })
  }
}

const createUnassignedEntity = async (
  digitalEntity: TransformationDefinitionDigitalEntity,
  planId: string | null,
  transformationTemplateId: string | null,
  db: PrismaClient,
) => {
  await db.unassignedDigitalEntity.create({
    data: {
      id: digitalEntity.id,
      type: digitalEntity.type,
      name: digitalEntity.name,
      planId: planId,
      transformationTemplateId: transformationTemplateId,
      xCoordinate: digitalEntity.xCoordinate,
      yCoordinate: digitalEntity.yCoordinate,
      fileTypes: digitalEntity.fileTypes ?? undefined,
    },
  })

  await db.digitalEntityFormField.updateMany({
    where: { transformationDefinitionDigitalEntityId: digitalEntity.id },
    data: {
      transformationDefinitionDigitalEntityId: null,
      unassignedDigitalEntityId: digitalEntity.id,
    },
  })
}

const createAssignedEntity = async (
  digitalEntity: TransformationDefinitionDigitalEntity,
  db: PrismaClient,
) => {
  await db.transformationDefinitionDigitalEntity.create({
    data: {
      type: digitalEntity.type,
      fileTypes: digitalEntity.fileTypes ?? undefined,
      name: digitalEntity.name,
      id: digitalEntity.id,
      xCoordinate: digitalEntity.xCoordinate,
      yCoordinate: digitalEntity.yCoordinate,
    },
  })

  await db.digitalEntityFormField.updateMany({
    where: { unassignedDigitalEntityId: digitalEntity.id },
    data: {
      unassignedDigitalEntityId: null,
      transformationDefinitionDigitalEntityId: digitalEntity.id,
    },
  })
}

const addTransformationTemplateToPlan = async (
  template: TransformationTemplate & {
    transformationDefinitions: TransformationWithInputsAndOutputs[]
  },
  planId: string,
  xCoordinate: number,
  yCoordinate: number,
  db: PrismaClient,
): Promise<TransformationWithInputsAndOutputs[]> => {
  const newIdsMap: Record<string, string> = {}
  const newTransformations: TransformationDefinition[] = []
  const result: TransformationWithInputsAndOutputs[] = []
  let xCoordinateDelta, yCoordinateDelta

  for (const transformation of template.transformationDefinitions) {
    if (!xCoordinateDelta) {
      xCoordinateDelta = xCoordinate - transformation.xCoordinate
    }
    if (!yCoordinateDelta) {
      yCoordinateDelta = yCoordinate - transformation.yCoordinate
    }
    const newTransformation = await db.transformationDefinition.create({
      data: {
        id: uuidv4(),
        name: transformation.name,
        xCoordinate: transformation.xCoordinate + xCoordinateDelta,
        yCoordinate: transformation.yCoordinate + yCoordinateDelta,
        planDefinitionId: planId,
        externalId: '',
      },
    })

    newIdsMap[transformation.id] = newTransformation.id
    newTransformations.push(newTransformation)
  }

  for (const transformation of template.transformationDefinitions) {
    const inputs = []
    const outputs = []
    const newId = newIdsMap[transformation.id]

    if (!newId) {
      throw new TRPCError({ code: 'NOT_FOUND' })
    }

    if (transformation.digitalEntityFormFields) {
      for (const formField of transformation.digitalEntityFormFields) {
        await db.digitalEntityFormField.create({
          data: {
            id: uuidv4(),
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

    for (const task of transformation.transformationDefinitionTasks) {
      const newTask = await db.taskDefinition.create({
        data: {
          id: uuidv4(),
          title: task.title,
          transformationDefinitionId: newId,
          description: '',
          type: task.type,
          createdAt: new Date(),
        },
      })

      for (const taskOption of task.taskDefinitionOptions) {
        await db.taskDefinitionOption.create({
          data: {
            taskDefinitionId: newTask.id,
            title: taskOption.title,
            createdAt: new Date(),
          },
        })
      }
    }

    for (const input of transformation.transformationDefinitionInputs) {
      if (
        input.type === 'Digital' &&
        input.transformationDefinitionDigitalEntityId &&
        input.digitalEntity
      ) {
        const newEntity = await db.transformationDefinitionDigitalEntity.create(
          {
            data: {
              id: uuidv4(),
              type: input.digitalEntity?.type,
              name: input.digitalEntity.name,
              xCoordinate:
                input.digitalEntity.xCoordinate + (xCoordinateDelta ?? 0),
              yCoordinate:
                input.digitalEntity.yCoordinate + (yCoordinateDelta ?? 0),
              fileTypes: input.digitalEntity.fileTypes ?? undefined,
              fileDescription: input.digitalEntity.fileDescription,
            },
          },
        )

        for (const formField of input.digitalEntity.digitalEntityFormFields) {
          await db.digitalEntityFormField.create({
            data: {
              id: uuidv4(),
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

        const newInput = await db.transformationDefinitionInput.create({
          data: {
            type: 'Digital',
            transformationDefinitionId: newId,
            transformationDefinitionDigitalEntityId: newEntity.id,
          },
        })

        // TODO: handle production entity

        inputs.push({
          ...newInput,
          digitalEntity: { ...newEntity, digitalEntityFormFields: [] },
        })
      } else if (
        input.type === 'TransformationConnection' &&
        input.connectedTransformationDefinitionId
      ) {
        const newInput = await db.transformationDefinitionInput.create({
          data: {
            type: 'TransformationConnection',
            transformationDefinitionId: newId,
            connectedTransformationDefinitionId:
              newIdsMap[input.connectedTransformationDefinitionId],
          },
        })

        inputs.push({
          ...newInput,
        })
      }
    }

    for (const output of transformation.transformationDefinitionOutputs) {
      if (
        output.type === 'Digital' &&
        output.transformationDefinitionDigitalEntityId &&
        output.digitalEntity
      ) {
        const newEntity = await db.transformationDefinitionDigitalEntity.create(
          {
            data: {
              id: uuidv4(),
              type: output.digitalEntity?.type,
              name: output.digitalEntity.name,
              xCoordinate:
                output.digitalEntity.xCoordinate + (xCoordinateDelta ?? 0),
              yCoordinate:
                output.digitalEntity.yCoordinate + (yCoordinateDelta ?? 0),
              fileTypes: output.digitalEntity.fileTypes ?? undefined,
              fileDescription: output.digitalEntity.fileDescription,
            },
          },
        )

        for (const formField of output.digitalEntity.digitalEntityFormFields) {
          await db.digitalEntityFormField.create({
            data: {
              id: uuidv4(),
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

        const newOutput = await db.transformationDefinitionOutput.create({
          data: {
            type: 'Digital',
            transformationDefinitionId:
              newIdsMap[transformation.id] ?? uuidv4(),
            transformationDefinitionDigitalEntityId: newEntity.id,
          },
        })

        // TODO: handle production entity

        outputs.push({
          ...newOutput,
          digitalEntity: { ...newEntity, digitalEntityFormFields: [] },
        })
      } else if (
        output.type === 'TransformationConnection' &&
        output.connectedTransformationDefinitionId
      ) {
        const newOutput = await db.transformationDefinitionOutput.create({
          data: {
            type: 'TransformationConnection',
            transformationDefinitionId: newId,
            connectedTransformationDefinitionId:
              newIdsMap[output.connectedTransformationDefinitionId],
          },
        })

        outputs.push({
          ...newOutput,
        })
      }
    }

    const newTransformation = newTransformations.find((t) => t.id === newId)
    if (newTransformation) {
      result.push({
        ...newTransformation,
        transformationDefinitionOutputs: outputs,
        transformationDefinitionInputs: inputs,
        transformationDefinitionTasks: [],
      })
    }
  }

  return result
}
