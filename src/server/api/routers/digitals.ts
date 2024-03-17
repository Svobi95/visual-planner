import {
  addFormFieldDigitalSchema,
  deleteEntityDigitalSchema,
  getSingleFormSchema,
  removeFormFieldDigitalSchema,
  updateFileDescriptionDigitalSchema,
  updateFileTypesDigitalSchema,
  updateNameDigitalSchema,
} from '~/validation/digitals'
import { createTRPCRouter, publicProcedure } from '../trpc'
import { TRPCError } from '@trpc/server'

export const digitalsRouter = createTRPCRouter({
  getSingleForm: publicProcedure
    .input(getSingleFormSchema)
    .query(async ({ ctx, input }) => {
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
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

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  getSingleFile: publicProcedure
    .input(getSingleFormSchema)
    .query(async ({ ctx, input }) => {
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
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

  updateName: publicProcedure
    .input(updateNameDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
          where: { id: input.id },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (unassigned) {
        const updatedDigital =
          await ctx.db.planDefinitionUnassignedDigitalEntity.update({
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
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
          where: { id: input.id },
        })

      if (unassigned) {
        const updatedDigital =
          await ctx.db.planDefinitionUnassignedDigitalEntity.update({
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
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
          where: { id: input.id },
        })

      if (unassigned) {
        const updatedDigital =
          await ctx.db.planDefinitionUnassignedDigitalEntity.update({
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
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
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
            planDefinitionUnassignedDigitalEntityId: unassigned.id,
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
          },
        })

        return
      }

      throw new TRPCError({ code: 'NOT_FOUND' })
    }),

  removeFormField: publicProcedure
    .input(removeFormFieldDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.digitalEntityFormField.delete({
        where: { id: input.id },
      })

      return
    }),

  delete: publicProcedure
    .input(deleteEntityDigitalSchema)
    .mutation(async ({ ctx, input }) => {
      const unassigned =
        await ctx.db.planDefinitionUnassignedDigitalEntity.findUnique({
          where: { id: input.id },
          include: {
            digitalEntityFormFields: true,
          },
        })

      if (unassigned) {
        await ctx.db.planDefinitionUnassignedDigitalEntity.delete({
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
