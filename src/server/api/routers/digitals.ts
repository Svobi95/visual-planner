import {
  addFormFieldDigitalSchema,
  copyDigitalSchema,
  deleteEntityDigitalSchema,
  getSingleFormSchema,
  moveFormFieldAboveDigitalSchema,
  moveFormFieldBelowDigitalSchema,
  removeFormFieldDigitalSchema,
  updateFileDescriptionDigitalSchema,
  updateFileTypesDigitalSchema,
  updateFormFieldDescriptionValueDigitalSchema,
  updateFormFieldIsMultiselectDigitalSchema,
  updateFormFieldNameDigitalSchema,
  updateFormFieldPlaceholderDigitalSchema,
  updateFormFieldSelectOptionsDigitalSchema,
  updateNameDigitalSchema,
} from '~/validation/digitals'
import { createTRPCRouter, publicProcedure } from '../trpc'
import { TRPCError } from '@trpc/server'
import { type DigitalEntityFormField, type PrismaClient } from '@prisma/client'
import { v4 as uuidv4 } from 'uuid'

export const digitalsRouter = createTRPCRouter({
  getSingleForm: publicProcedure
    .input(getSingleFormSchema)
    .query(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        return unassigned
      }
      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        return assigned
      }
      const transformation = await ctx.db.transformationDefinition.findUnique({
        where: { id: input.id },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (transformation) {
        return transformation
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  getSingleFile: publicProcedure
    .input(getSingleFormSchema)
    .query(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
      })

      if (unassigned) {
        return unassigned
      }
      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
        })

      if (assigned) {
        return assigned
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  copy: publicProcedure
    .input(copyDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.copiedId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        const newDigital = await ctx.db.unassignedDigitalEntity.create({
          data: {
            id: input.newId,
            name: `${unassigned.name} - copy`,
            type: unassigned.type,
            fileDescription: unassigned.fileDescription,
            fileTypes: unassigned.fileTypes,
            planId: unassigned.planId,
            transformationTemplateId: unassigned.transformationTemplateId,
            xCoordinate: input.xCoordinate,
            yCoordinate: input.yCoordinate,
          },
        })

        for (const formField of unassigned.digitalEntityFormFields) {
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
              unassignedDigitalEntityId: newDigital.id,
            },
          })
        }

        return newDigital
      }

      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.copiedId },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        const newDigital = await ctx.db.unassignedDigitalEntity.create({
          data: {
            id: input.newId,
            name: `${assigned.name} - copy`,
            type: assigned.type,
            fileDescription: assigned.fileDescription,
            fileTypes: assigned.fileTypes,
            xCoordinate: input.xCoordinate,
            yCoordinate: input.yCoordinate,
            planId: input.planId,
            transformationTemplateId: input.transformationTemplateId,
          },
        })

        for (const formField of assigned.digitalEntityFormFields) {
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
              unassignedDigitalEntityId: newDigital.id,
            },
          })
        }

        return newDigital
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateName: publicProcedure
    .input(updateNameDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        const updatedDigital = await ctx.db.unassignedDigitalEntity.update({
          where: { id: input.id },
          data: {
            name: input.name,
          },
        })
        return updatedDigital
      }
      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        const updatedDigital =
          await ctx.db.transformationDefinitionDigitalEntity.update({
            where: { id: input.id },
            data: {
              name: input.name,
            },
          })
        return updatedDigital
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateFileDescription: publicProcedure
    .input(updateFileDescriptionDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
      })

      if (unassigned) {
        const updatedDigital = await ctx.db.unassignedDigitalEntity.update({
          where: { id: input.id },
          data: {
            fileDescription: input.description,
          },
        })
        return updatedDigital
      }

      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
        })

      if (assigned) {
        const updatedDigital =
          await ctx.db.transformationDefinitionDigitalEntity.update({
            where: { id: input.id },
            data: {
              fileDescription: input.description,
            },
          })
        return updatedDigital
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateFileTypes: publicProcedure
    .input(updateFileTypesDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
      })

      if (unassigned) {
        const updatedDigital = await ctx.db.unassignedDigitalEntity.update({
          where: { id: input.id },
          data: {
            fileTypes: input.fileTypes,
          },
        })
        return updatedDigital
      }

      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
        })

      if (assigned) {
        const updatedDigital =
          await ctx.db.transformationDefinitionDigitalEntity.update({
            where: { id: input.id },
            data: {
              fileTypes: input.fileTypes,
            },
          })
        return updatedDigital
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  addFormField: publicProcedure
    .input(addFormFieldDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        if (unassigned.type !== 'Form') {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Form field is only assignable to Form type entity',
          })
        }

        await ctx.db.digitalEntityFormField.create({
          data: {
            name: '',
            type: input.type,
            unassignedDigitalEntityId: unassigned.id,
            order: unassigned.digitalEntityFormFields.length,
          },
        })

        return
      }
      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        if (assigned.type !== 'Form') {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Form field is only assignable to Form type entity',
          })
        }

        await ctx.db.digitalEntityFormField.create({
          data: {
            name: '',
            type: input.type,
            transformationDefinitionDigitalEntityId: assigned.id,
            order: assigned.digitalEntityFormFields.length,
          },
        })
        return
      }

      const transformation = await ctx.db.transformationDefinition.findUnique({
        where: { id: input.id },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (transformation) {
        await ctx.db.digitalEntityFormField.create({
          data: {
            name: '',
            type: input.type,
            transformationDefinitionId: transformation.id,
            order: transformation.digitalEntityFormFields.length,
          },
        })

        return
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  updateFormFieldDescriptionValue: publicProcedure
    .input(updateFormFieldDescriptionValueDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation = await ctx.db.digitalEntityFormField.update({
        where: { id: input.id },
        data: {
          descriptionValue: input.description,
        },
      })

      return updatedTransformation
    }),

  updateFormFieldName: publicProcedure
    .input(updateFormFieldNameDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation = await ctx.db.digitalEntityFormField.update({
        where: { id: input.id },
        data: {
          name: input.name,
        },
      })

      return updatedTransformation
    }),

  updateFormFieldPlaceholder: publicProcedure
    .input(updateFormFieldPlaceholderDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation = await ctx.db.digitalEntityFormField.update({
        where: { id: input.id },
        data: {
          placeholder: input.placeholder,
        },
      })

      return updatedTransformation
    }),

  updateFormFieldIsMultiselect: publicProcedure
    .input(updateFormFieldIsMultiselectDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation = await ctx.db.digitalEntityFormField.update({
        where: { id: input.id },
        data: {
          isMultipleSelect: input.isMultiselect,
        },
      })

      return updatedTransformation
    }),

  updateFormFieldSelectOptions: publicProcedure
    .input(updateFormFieldSelectOptionsDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const updatedTransformation = await ctx.db.digitalEntityFormField.update({
        where: { id: input.id },
        data: {
          options: input.options,
        },
      })

      return updatedTransformation
    }),

  moveFormFieldBelow: publicProcedure
    .input(moveFormFieldBelowDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.formId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        await moveFormField(
          input.movedFieldId,
          input.moveBelowFieldId,
          unassigned.digitalEntityFormFields,
          true,
          ctx.db,
        )

        return unassigned
      }

      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.formId },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        await moveFormField(
          input.movedFieldId,
          input.moveBelowFieldId,
          assigned.digitalEntityFormFields,
          true,
          ctx.db,
        )

        return assigned
      }

      const transformation = await ctx.db.transformationDefinition.findUnique({
        where: { id: input.formId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (transformation) {
        await moveFormField(
          input.movedFieldId,
          input.moveBelowFieldId,
          transformation.digitalEntityFormFields,
          true,
          ctx.db,
        )

        return transformation
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  moveFormFieldAbove: publicProcedure
    .input(moveFormFieldAboveDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.formId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        await moveFormField(
          input.movedFieldId,
          input.moveAboveFieldId,
          unassigned.digitalEntityFormFields,
          false,
          ctx.db,
        )

        return unassigned
      }

      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.formId },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        await moveFormField(
          input.movedFieldId,
          input.moveAboveFieldId,
          assigned.digitalEntityFormFields,
          false,
          ctx.db,
        )

        return assigned
      }

      const transformation = await ctx.db.transformationDefinition.findUnique({
        where: { id: input.formId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (transformation) {
        await moveFormField(
          input.movedFieldId,
          input.moveAboveFieldId,
          transformation.digitalEntityFormFields,
          false,
          ctx.db,
        )

        return transformation
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  removeFormField: publicProcedure
    .input(removeFormFieldDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.formId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        const deletedFormField = unassigned.digitalEntityFormFields.find(
          (formField) => formField.id === input.id,
        )

        if (!deletedFormField) {
          throw new TRPCError({ code: 'NOT_FOUND' })
        }

        const formFieldsWithHigherOrder =
          unassigned.digitalEntityFormFields.filter(
            (formField) => formField.order > deletedFormField.order,
          )

        formFieldsWithHigherOrder.forEach(async (formField) => {
          await ctx.db.digitalEntityFormField.update({
            where: { id: formField.id },
            data: {
              order: formField.order - 1,
            },
          })
        })

        await ctx.db.digitalEntityFormField.delete({
          where: { id: deletedFormField.id },
        })

        return 'Success'
      }

      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.formId },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (assigned) {
        const deletedFormField = assigned.digitalEntityFormFields.find(
          (formField) => formField.id === input.id,
        )

        if (!deletedFormField) {
          throw new TRPCError({ code: 'NOT_FOUND' })
        }

        const formFieldsWithHigherOrder =
          assigned.digitalEntityFormFields.filter(
            (formField) => formField.order > deletedFormField.order,
          )

        formFieldsWithHigherOrder.forEach(async (formField) => {
          await ctx.db.digitalEntityFormField.update({
            where: { id: formField.id },
            data: {
              order: formField.order - 1,
            },
          })
        })

        await ctx.db.digitalEntityFormField.delete({
          where: { id: deletedFormField.id },
        })

        return 'Success'
      }

      const transformation = await ctx.db.transformationDefinition.findUnique({
        where: { id: input.formId },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (transformation) {
        const deletedFormField = transformation.digitalEntityFormFields.find(
          (formField) => formField.id === input.id,
        )

        if (!deletedFormField) {
          throw new TRPCError({ code: 'NOT_FOUND' })
        }

        const formFieldsWithHigherOrder =
          transformation.digitalEntityFormFields.filter(
            (formField) => formField.order > deletedFormField.order,
          )

        formFieldsWithHigherOrder.forEach(async (formField) => {
          await ctx.db.digitalEntityFormField.update({
            where: { id: formField.id },
            data: {
              order: formField.order - 1,
            },
          })
        })

        await ctx.db.digitalEntityFormField.delete({
          where: { id: deletedFormField.id },
        })

        return 'Success'
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  delete: publicProcedure
    .input(deleteEntityDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned = await ctx.db.unassignedDigitalEntity.findUnique({
        where: { id: input.id },
        include: {
          digitalEntityFormFields: true,
        },
      })

      if (unassigned) {
        await ctx.db.digitalEntityFormField.deleteMany({
          where: { unassignedDigitalEntityId: input.id },
        })

        await ctx.db.unassignedDigitalEntity.delete({
          where: { id: input.id },
        })

        return 'Success'
      }
      const assigned =
        await ctx.db.transformationDefinitionDigitalEntity.findUnique({
          where: { id: input.id },
          include: {
            transformationDefinitionInputs: true,
            transformationDefinitionOutputs: true,
          },
        })

      if (assigned) {
        await ctx.db.digitalEntityFormField.deleteMany({
          where: { transformationDefinitionDigitalEntityId: input.id },
        })

        const transformationInputs =
          await ctx.db.transformationDefinitionInput.findMany({
            where: { digitalEntity: { id: input.id } },
          })

        // REmove all inputs where the entity is assigned
        for (const transformationInput of transformationInputs) {
          await ctx.db.transformationDefinitionInput.delete({
            where: { id: transformationInput.id },
          })
        }
        const transformationOutputs =
          await ctx.db.transformationDefinitionOutput.findMany({
            where: { digitalEntity: { id: input.id } },
          })

        // REmove all outputs where the entity is assigned
        for (const transformationOutput of transformationOutputs) {
          await ctx.db.transformationDefinitionOutput.delete({
            where: { id: transformationOutput.id },
          })
        }

        await ctx.db.transformationDefinitionDigitalEntity.delete({
          where: { id: input.id },
        })

        return 'Success'
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),
})

const moveFormField = async (
  movedFormFieldId: string,
  pivotFormFieldId: string,
  allFormFields: DigitalEntityFormField[],
  below: boolean,
  db: PrismaClient,
) => {
  const movedField = allFormFields.find(
    (formField) => formField.id === movedFormFieldId,
  )
  const pivotField = allFormFields.find(
    (formField) => formField.id === pivotFormFieldId,
  )

  if (!movedField || !pivotField) {
    throw new TRPCError({ code: 'NOT_FOUND' })
  }

  if (below && movedField.order === pivotField.order + 1) {
    return
  }

  if (!below && movedField.order === pivotField.order - 1) {
    return
  }

  const isMovedLowerOrder = movedField.order < pivotField.order
  const lowerOrder = isMovedLowerOrder ? movedField.order : pivotField.order
  const higherOrder = isMovedLowerOrder ? pivotField.order : movedField.order

  for (const formField of allFormFields) {
    if (formField.order < lowerOrder || formField.order > higherOrder) continue

    if (formField.id === movedFormFieldId) {
      await db.digitalEntityFormField.update({
        where: { id: formField.id },
        data: {
          order:
            pivotField.order + (isMovedLowerOrder ? 0 : 1) + (below ? 0 : -1),
        },
      })

      continue
    }

    if (formField.id === pivotFormFieldId) {
      await db.digitalEntityFormField.update({
        where: { id: formField.id },
        data: {
          order:
            pivotField.order + (isMovedLowerOrder ? -1 : 0) + (below ? 0 : 1),
        },
      })

      continue
    }

    if (formField.order > lowerOrder && formField.order < higherOrder) {
      await db.digitalEntityFormField.update({
        where: { id: formField.id },
        data: {
          order: formField.order + (isMovedLowerOrder ? -1 : 1),
        },
      })
    }
  }
}
