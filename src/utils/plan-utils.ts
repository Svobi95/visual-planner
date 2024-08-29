import {
  type DigitalEntityFormField,
  type PlanDefinition,
  type TransformationDefinitionDigitalEntity,
  type TransformationDefinitionInput,
} from '@prisma/client'
import { type TransformationWithInputsAndOutputs } from '~/types/types'

export const createDownloadObjectFromPlan = (
  plan: PlanDefinition & {
    transformationDefinitions: TransformationWithInputsAndOutputs[]
  },
) => {
  const result = {
    id: plan.id,
    name: plan.name,
    transformations: getTransformationsForDownloadObject(
      plan.transformationDefinitions,
    ),
  }

  return result
}

const getTransformationsForDownloadObject = (
  transformations: TransformationWithInputsAndOutputs[],
) => {
  return transformations.map((transformation) => ({
    id: transformation.id,
    name: transformation.name,
    note: transformation.note ?? undefined,
    inputs: getEntitiesForDownloadObject(
      transformation.transformationDefinitionInputs,
    ),
    outputs: getEntitiesForDownloadObject(
      transformation.transformationDefinitionOutputs,
    ),
  }))
}

const getEntitiesForDownloadObject = (
  inputs: (TransformationDefinitionInput & {
    digitalEntity?:
      | (TransformationDefinitionDigitalEntity & {
          digitalEntityFormFields: DigitalEntityFormField[]
        })
      | null
  })[],
) => {
  return inputs.map((input) => {
    if (input.digitalEntity) {
      return {
        id: input.digitalEntity.id,
        name: input.digitalEntity.name,
        type: input.digitalEntity.type,
        fileTypes:
          input.digitalEntity.type === 'File'
            ? input.digitalEntity.fileTypes
            : undefined,
        fileDescription:
          input.digitalEntity.type === 'File'
            ? input.digitalEntity.fileDescription
            : undefined,
        formFields:
          input.digitalEntity.type === 'Form'
            ? input.digitalEntity.digitalEntityFormFields.map((formField) => {
                if (formField.type === 'Description') {
                  return {
                    id: formField.id,
                    description: formField.descriptionValue,
                    order: formField.order,
                  }
                }
                if (formField.type === 'Select') {
                  return {
                    id: formField.id,
                    name: formField.name,
                    isMultipleSelect: formField.isMultipleSelect,
                    options: JSON.parse(
                      formField.options as string,
                    ) as string[],
                    order: formField.order,
                  }
                }
                if (formField.type === 'Text') {
                  return {
                    id: formField.id,
                    name: formField.name,
                    placeholder: formField.placeholder,
                    order: formField.order,
                  }
                }
              })
            : undefined,
      }
    }
  })
}
