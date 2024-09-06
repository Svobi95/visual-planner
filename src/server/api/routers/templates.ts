import { type PrismaClient } from '@prisma/client'
import { type TransformationWithInputsAndOutputs } from '../../../types/types'
import {
  createFromExistingTemplateSchema,
  createTransformationTemplateSchema,
  deleteTransformationTemplateSchema,
  getSingleTransformationTemplateSchema,
  updateTransformationTemplateSchema,
} from '../../../validation/templates'
import { createTRPCRouter, publicProcedure } from '../trpc'
import { v4 as uuidv4 } from 'uuid'
import { TRPCError } from '@trpc/server'

export const templatesRouter = createTRPCRouter({
  getSingleTransformationTemplate: publicProcedure
    .input(getSingleTransformationTemplateSchema)
    .query(async ({ ctx, input }) => {
      const transformation =
        await ctx.db.transformationTemplate.findUniqueOrThrow({
          where: { id: input.id },
          include: {
            unassignedDigitalEntities: true,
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

      return transformation
    }),

  getAllTransformationTemplates: publicProcedure.query(async ({ ctx }) => {
    const transformations = await ctx.db.transformationTemplate.findMany()
    const transformationsCount = await ctx.db.transformationTemplate.count()

    return { data: transformations, count: transformationsCount }
  }),

  create: publicProcedure
    .input(createTransformationTemplateSchema)
    .mutation(async ({ ctx, input }) => {
      const newTransformationTemplate =
        await ctx.db.transformationTemplate.create({
          data: {
            name: input.name,
            externalId: '',
          },
        })

      return newTransformationTemplate
    }),

  createFromExisting: publicProcedure
    .input(createFromExistingTemplateSchema)
    .mutation(async ({ ctx, input }) => {
      const transformation =
        await ctx.db.transformationDefinition.findUniqueOrThrow({
          where: {
            id: input.transformationId,
          },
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
        })

      await createTemplateFromTransformation(transformation, ctx.db)
      return
    }),

  update: publicProcedure
    .input(updateTransformationTemplateSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformationTemplate =
        await ctx.db.transformationTemplate.update({
          where: { id: input.id },
          data: {
            name: input.name,
          },
        })

      return updatedTransformationTemplate
    }),

  delete: publicProcedure
    .input(deleteTransformationTemplateSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.transformationTemplate.delete({ where: { id: input.id } })

      return
    }),
})

const createTemplateFromTransformation = async (
  transformationDefinition: TransformationWithInputsAndOutputs,
  db: PrismaClient,
) => {
  const newTransformationTemplate = await db.transformationTemplate.create({
    data: {
      id: uuidv4(),
      name: `${transformationDefinition.name} - Template`,
      externalId: '',
    },
  })

  const newTransformation = await db.transformationDefinition.create({
    data: {
      id: uuidv4(),
      name: transformationDefinition.name,
      xCoordinate: 0,
      yCoordinate: 0,
      transformationTemplateId: newTransformationTemplate.id,
      externalId: '',
      stationId: transformationDefinition.stationId,
    },
  })

  if (transformationDefinition.digitalEntityFormFields) {
    for (const formField of transformationDefinition.digitalEntityFormFields) {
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
          transformationDefinitionId: newTransformation.id,
        },
      })
    }
  }

  for (const task of transformationDefinition.transformationDefinitionTasks) {
    const newTask = await db.taskDefinition.create({
      data: {
        id: uuidv4(),
        title: task.title,
        transformationDefinitionId: newTransformation.id,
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

  for (const input of transformationDefinition.transformationDefinitionInputs) {
    if (
      input.type === 'Digital' &&
      input.transformationDefinitionDigitalEntityId &&
      input.digitalEntity
    ) {
      const newEntity = await db.transformationDefinitionDigitalEntity.create({
        data: {
          id: uuidv4(),
          type: input.digitalEntity?.type,
          name: input.digitalEntity.name,
          xCoordinate:
            input.digitalEntity.xCoordinate -
            transformationDefinition.xCoordinate,
          yCoordinate:
            input.digitalEntity.yCoordinate -
            transformationDefinition.yCoordinate,
          fileTypes: input.digitalEntity.fileTypes ?? undefined,
          fileDescription: input.digitalEntity.fileDescription,
        },
      })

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

      await db.transformationDefinitionInput.create({
        data: {
          type: 'Digital',
          transformationDefinitionId: newTransformation.id,
          transformationDefinitionDigitalEntityId: newEntity.id,
        },
      })

      // TODO: handle production entity
    } else if (
      input.type === 'TransformationConnection' &&
      input.connectedTransformationDefinitionId
    ) {
      const inputTransformation = await db.transformationDefinition.findUnique({
        where: { id: input.connectedTransformationDefinitionId },
        include: {
          transformationDefinitionTasks: {
            include: {
              taskDefinitionOptions: true,
            },
          },
        },
      })

      if (!inputTransformation) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      const newInputTransformation = await db.transformationDefinition.create({
        data: {
          id: uuidv4(),
          name: inputTransformation.name,
          xCoordinate:
            inputTransformation.xCoordinate -
            transformationDefinition.xCoordinate,
          yCoordinate:
            inputTransformation.yCoordinate -
            transformationDefinition.yCoordinate,
          transformationTemplateId: newTransformationTemplate.id,
          externalId: '',
          stationId: inputTransformation.stationId,
        },
      })

      for (const task of inputTransformation.transformationDefinitionTasks) {
        const newTask = await db.taskDefinition.create({
          data: {
            id: uuidv4(),
            title: task.title,
            transformationDefinitionId: newInputTransformation.id,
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

      await db.transformationDefinitionInput.create({
        data: {
          type: 'TransformationConnection',
          transformationDefinitionId: newTransformation.id,
          connectedTransformationDefinitionId: newInputTransformation.id,
        },
      })

      await db.transformationDefinitionOutput.create({
        data: {
          type: 'TransformationConnection',
          transformationDefinitionId: newInputTransformation.id,
          connectedTransformationDefinitionId: newTransformation.id,
        },
      })
    }
  }

  for (const output of transformationDefinition.transformationDefinitionOutputs) {
    if (
      output.type === 'Digital' &&
      output.transformationDefinitionDigitalEntityId &&
      output.digitalEntity
    ) {
      const newEntity = await db.transformationDefinitionDigitalEntity.create({
        data: {
          id: uuidv4(),
          type: output.digitalEntity?.type,
          name: output.digitalEntity.name,
          xCoordinate:
            output.digitalEntity.xCoordinate -
            transformationDefinition.xCoordinate,
          yCoordinate:
            output.digitalEntity.yCoordinate -
            transformationDefinition.yCoordinate,
          fileTypes: output.digitalEntity.fileTypes ?? undefined,
          fileDescription: output.digitalEntity.fileDescription,
        },
      })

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

      await db.transformationDefinitionOutput.create({
        data: {
          type: 'Digital',
          transformationDefinitionId: newTransformation.id,
          transformationDefinitionDigitalEntityId: newEntity.id,
        },
      })

      // TODO: handle production entity
    } else if (
      output.type === 'TransformationConnection' &&
      output.connectedTransformationDefinitionId
    ) {
      const outputTransformation = await db.transformationDefinition.findUnique(
        {
          where: { id: output.connectedTransformationDefinitionId },
          include: {
            transformationDefinitionTasks: {
              include: {
                taskDefinitionOptions: true,
              },
            },
          },
        },
      )

      if (!outputTransformation) {
        throw new TRPCError({ code: 'NOT_FOUND' })
      }

      const newOutputTransformation = await db.transformationDefinition.create({
        data: {
          id: uuidv4(),
          name: outputTransformation.name,
          xCoordinate:
            outputTransformation.xCoordinate -
            transformationDefinition.xCoordinate,
          yCoordinate:
            outputTransformation.yCoordinate -
            transformationDefinition.yCoordinate,
          transformationTemplateId: newTransformationTemplate.id,
          externalId: '',
          stationId: outputTransformation.stationId,
        },
      })

      for (const task of outputTransformation.transformationDefinitionTasks) {
        const newTask = await db.taskDefinition.create({
          data: {
            id: uuidv4(),
            title: task.title,
            transformationDefinitionId: newOutputTransformation.id,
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

      await db.transformationDefinitionOutput.create({
        data: {
          type: 'TransformationConnection',
          transformationDefinitionId: newTransformation.id,
          connectedTransformationDefinitionId: newOutputTransformation.id,
        },
      })

      await db.transformationDefinitionInput.create({
        data: {
          type: 'TransformationConnection',
          transformationDefinitionId: newOutputTransformation.id,
          connectedTransformationDefinitionId: newTransformation.id,
        },
      })
    }
  }
}
