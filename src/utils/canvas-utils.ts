import { type UnassignedDigitalEntity } from '@prisma/client'
import { type Edge, MarkerType, type Node } from 'reactflow'
import { type TransformationWithInputsAndOutputs } from '~/types/types'

export const getAllNodesFromTransformations = (
  transformations: TransformationWithInputsAndOutputs[],
): Node[] => {
  const result: Node[] = []
  for (const transformation of transformations) {
    result.push({
      id: transformation.id,
      type: 'transformation',
      position: {
        x: transformation.xCoordinate,
        y: transformation.yCoordinate,
      },
      data: {
        name: transformation.name,
        station: transformation.stationId,
      },
    })

    for (const input of transformation.transformationDefinitionInputs) {
      if (input.digitalEntity) {
        result.push({
          id: input.digitalEntity.id,
          type: input.digitalEntity.type === 'File' ? 'file' : 'form',
          position: {
            x: input.digitalEntity.xCoordinate,
            y: input.digitalEntity.yCoordinate,
          },
          data: {
            name: input.digitalEntity.name,
          },
        })
      }
    }

    for (const output of transformation.transformationDefinitionOutputs) {
      if (output.digitalEntity) {
        result.push({
          id: output.digitalEntity.id,
          type: output.digitalEntity.type === 'File' ? 'file' : 'form',
          position: {
            x: output.digitalEntity.xCoordinate,
            y: output.digitalEntity.yCoordinate,
          },
          data: {
            name: output.digitalEntity.name,
          },
        })
      }
    }
  }

  return result
}

export const getAllNodesFromUnassignedEntities = (
  entities: UnassignedDigitalEntity[],
): Node[] => {
  const result: Node[] = []
  for (const entity of entities) {
    result.push({
      id: entity.id,
      type: entity.type === 'File' ? 'file' : 'form',
      position: {
        x: entity.xCoordinate,
        y: entity.yCoordinate,
      },
      data: {
        name: entity.name,
      },
    })
  }

  return result
}

export const getAllEdgesFromTransformations = (
  transformations: TransformationWithInputsAndOutputs[],
): Edge[] => {
  const result: Edge[] = []
  for (const transformation of transformations) {
    for (const input of transformation.transformationDefinitionInputs) {
      if (input.digitalEntity) {
        result.push({
          id: `${input.digitalEntity.id}-${transformation.id}`,
          source: input.digitalEntity.id,
          target: transformation.id,
          sourceHandle: `${input.digitalEntity.id}-source`,
          targetHandle: `${transformation.id}-target`,
          markerEnd: {
            type: MarkerType.Arrow,
            width: 40,
            height: 40,
            color: '#A855F7',
          },
          style: { stroke: '#A855F7' },
        })
      } else if (input.connectedTransformationDefinitionId) {
        result.push({
          id: `${input.connectedTransformationDefinitionId}-${transformation.id}`,
          source: input.connectedTransformationDefinitionId,
          target: transformation.id,
          sourceHandle: `${input.connectedTransformationDefinitionId}-source`,
          targetHandle: `${transformation.id}-target`,
          markerEnd: {
            type: MarkerType.Arrow,
            width: 40,
            height: 40,
            color: '#A855F7',
          },
          style: { stroke: '#A855F7' },
        })
      }
    }

    for (const output of transformation.transformationDefinitionOutputs) {
      if (output.digitalEntity) {
        result.push({
          id: `${transformation.id}-${output.digitalEntity.id}`,
          source: transformation.id,
          target: output.digitalEntity.id,
          sourceHandle: `${transformation.id}-source`,
          targetHandle: `${output.digitalEntity.id}-target`,
          markerEnd: {
            type: MarkerType.Arrow,
            width: 40,
            height: 40,
            color: '#A855F7',
          },
          style: { stroke: '#A855F7' },
        })
      }
    }
  }

  return result
}
