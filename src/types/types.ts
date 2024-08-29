import {
  type TaskDefinition,
  type TaskDefinitionOption,
  type DigitalEntityFormField,
  type TransformationDefinition,
  type TransformationDefinitionDigitalEntity,
  type TransformationDefinitionInput,
  type TransformationDefinitionOutput,
} from '@prisma/client'
import { type XYPosition } from 'reactflow'

export const nodeTypes = ['transformation', 'file', 'form'] as const
export type NodeType = (typeof nodeTypes)[number] // 'transformation' | 'file' | 'form'

export interface TransformationNodeData {
  name: string
  stationId?: string
}

export interface FileNodeData {
  name: string
}

export interface FormNodeData {
  name: string
}

export type ReactFlowNode = {
  id: string
  type: NodeType
  position: XYPosition
  data: TransformationNodeData | FileNodeData | FormNodeData
}

export type TransformationWithInputsAndOutputs = TransformationDefinition & {
  transformationDefinitionInputs: (TransformationDefinitionInput & {
    digitalEntity?:
      | (TransformationDefinitionDigitalEntity & {
          digitalEntityFormFields: DigitalEntityFormField[]
        })
      | null
  })[]
  transformationDefinitionOutputs: (TransformationDefinitionOutput & {
    digitalEntity?:
      | (TransformationDefinitionDigitalEntity & {
          digitalEntityFormFields: DigitalEntityFormField[]
        })
      | null
  })[]
  transformationDefinitionTasks: (TaskDefinition & {
    taskDefinitionOptions: TaskDefinitionOption[]
  })[]
  digitalEntityFormFields?: DigitalEntityFormField[]
}
