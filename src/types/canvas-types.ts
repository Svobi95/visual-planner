import { type NodeType } from './types'

export interface NodeAddedData {
  id: string
  type: NodeType
  name: string
  xCoordinate: number
  yCoordinate: number
}

export interface NodeMovedData {
  id: string
  type: NodeType
  xCoordinate: number
  yCoordinate: number
}

export interface NewConnectionData {
  source: {
    id: string
    type: NodeType
  }
  target: {
    id: string
    type: NodeType
  }
}

export interface ChangedConnectionData {
  oldConnection: {
    source: {
      id: string
      type: NodeType
    }
    target: {
      id: string
      type: NodeType
    }
  }
  newConnection: {
    source: {
      id: string
      type: NodeType
    }
    target: {
      id: string
      type: NodeType
    }
  }
}

export interface RemovedConnectionData {
  source: {
    id: string
    type: NodeType
  }
  target: {
    id: string
    type: NodeType
  }
}
