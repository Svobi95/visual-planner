import { type NodeType } from './types'

export interface SimpleNode {
  id: string
  type: NodeType
}

export interface NodeAddedData {
  id: string
  type: NodeType
  name: string
  xCoordinate: number
  yCoordinate: number
}

export interface NodeAddedTemplateData {
  xCoordinate: number
  yCoordinate: number
  transformationTemplateId: string
}

export interface NodeMovedData {
  id: string
  type: NodeType
  xCoordinate: number
  yCoordinate: number
}

export interface NewConnectionData {
  source: SimpleNode
  target: SimpleNode
}

export interface ChangedConnectionData {
  oldConnection: {
    source: SimpleNode
    target: SimpleNode
  }
  newConnection: {
    source: SimpleNode
    target: SimpleNode
  }
}

export interface RemovedConnectionData {
  source: SimpleNode
  target: SimpleNode
}

export interface CopyNodeData {
  copiedNodeId: string
  newNode: SimpleNode & {
    xCoordinate: number
    yCoordinate: number
  }
}
