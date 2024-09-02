'use client'

import { type DragEvent, useCallback, useRef, useState } from 'react'
import ReactFlow, {
  Background,
  useNodesState,
  type ReactFlowInstance,
  useEdgesState,
  addEdge,
  type Connection,
  type Edge,
  type Node,
  MarkerType,
  useOnSelectionChange,
  updateEdge,
} from 'reactflow'
import { v4 as uuidv4 } from 'uuid'
import CanvasControls from './CanvasControls'
import TransformationNode from './nodes/TransformationNode'
import {
  type NodeType,
  type ReactFlowNode,
  type TransformationWithInputsAndOutputs,
  nodeTypes,
} from '../../../types/types'
import { toast } from 'react-toastify'
import FileNode from './nodes/FileNode'
import FormNode from './nodes/FormNode'
import {
  type SimpleNode,
  type ChangedConnectionData,
  type NewConnectionData,
  type NodeAddedData,
  type NodeMovedData,
  type RemovedConnectionData,
  type NodeAddedTemplateData,
  type CopyNodeData,
} from '~/types/canvas-types'
import {
  getAllEdgesFromTransformations,
  getAllNodesFromTransformations,
} from '../../../utils/canvas-utils'
import { COPIED_NODE_POSITION_DELTA } from '../../../constants'

interface CanvasProps {
  defaultNodes: Node[]
  defaultEdges: Edge[]
  onNodeAdded: (data: NodeAddedData) => Promise<boolean>
  onNodeTemplateAdded: (
    data: NodeAddedTemplateData,
  ) => Promise<
    { transformations: TransformationWithInputsAndOutputs[] } | false
  >
  onNodeMoved: (data: NodeMovedData) => Promise<boolean>
  onNewConnection: (data: NewConnectionData) => Promise<boolean>
  onConnectionChanged: (data: ChangedConnectionData) => Promise<boolean>
  onConnectionRemoved: (data: RemovedConnectionData) => Promise<boolean>
  onNodeSelectionChange: (node: SimpleNode | undefined) => void
  onDeleteNode: (node: SimpleNode) => Promise<boolean>
  onCopyNode: (node: CopyNodeData) => Promise<boolean>
}

const customNodes = {
  transformation: TransformationNode,
  file: FileNode,
  form: FormNode,
}

const MARKER_SETTINGS = {
  type: MarkerType.Arrow,
  width: 40,
  height: 40,
  color: '#A855F7',
}

const Canvas: React.FC<CanvasProps> = ({
  defaultNodes,
  defaultEdges,
  onNodeAdded,
  onNodeTemplateAdded,
  onNodeMoved,
  onNewConnection,
  onConnectionChanged,
  onConnectionRemoved,
  onNodeSelectionChange,
  onDeleteNode,
  onCopyNode,
}) => {
  const edgeUpdateSuccessful = useRef(true)
  const reactFlowWrapper = useRef(null)
  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null)
  const [selectedNode, setSelectedNode] = useState<SimpleNode | undefined>()
  const [selectedEdge, setSelectedEdge] = useState<Edge | undefined>()
  const [nodes, setNodes, onNodesChange] = useNodesState(defaultNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(defaultEdges)
  const [isLocked, setIsLocked] = useState(false)
  const [copiedNodeId, setCopiedNodeId] = useState<string>()
  const [mouseLocation, setMouseLocation] = useState({ x: 0, y: 0 })

  useOnSelectionChange({
    onChange: ({ nodes, edges }) => {
      const selectedNode = nodes.find((node) => node.id)
      const selectedEdge = edges.find((edge) => edge.id)

      if (selectedNode) {
        onNodeSelectionChange({
          id: selectedNode.id,
          type: selectedNode.type as NodeType,
        })
        setSelectedNode({
          id: selectedNode.id,
          type: selectedNode.type as NodeType,
        })
      } else {
        onNodeSelectionChange(undefined)
        setSelectedNode(undefined)
      }

      setSelectedEdge(selectedEdge)
      setEdges((prevEdges) =>
        prevEdges.map((edge) => {
          if (edge.id === selectedEdge?.id) {
            return { ...edge, animated: true }
          } else {
            return { ...edge, animated: false }
          }
        }),
      )
    },
  })

  const isValidConnection = (sourceNode: Node, targetNode: Node) => {
    return (
      sourceNode.type === 'transformation' ||
      targetNode.type === 'transformation'
    )
  }

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    async (event: DragEvent) => {
      event.preventDefault()

      if (!reactFlowInstance) return

      const type = event.dataTransfer.getData('nodeType') as NodeType
      const name = event.dataTransfer.getData('name')
      const transformationTemplateId = event.dataTransfer.getData(
        'transformationTemplateId',
      )

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type || !nodeTypes.includes(type)) {
        return
      }

      // reactFlowInstance.project was renamed to reactFlowInstance.screenToFlowPosition
      // and you don't need to subtract the reactFlowBounds.left/top anymore
      // details: https://reactflow.dev/whats-new/2023-11-10
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      })

      if (transformationTemplateId) {
        const result = await onNodeTemplateAdded({
          xCoordinate: position.x,
          yCoordinate: position.y,
          transformationTemplateId: transformationTemplateId,
        })

        // If server doesn't return error, set nodes from template
        if (result) {
          setNodes((nds) =>
            nds.concat([
              ...getAllNodesFromTransformations(result.transformations),
            ]),
          )
          setEdges((edgs) =>
            edgs.concat([
              ...getAllEdgesFromTransformations(result.transformations),
            ]),
          )
        }
      } else {
        const newNode: ReactFlowNode = {
          id: uuidv4(),
          type,
          position,
          data: {
            name: name,
          },
        }

        setNodes((nds) => nds.concat(newNode))

        const result = await onNodeAdded({
          id: newNode.id,
          name,
          type,
          xCoordinate: position.x,
          yCoordinate: position.y,
        })

        // If server returns error, revert changes
        if (!result) {
          setNodes((nds) => nds.filter((node) => node.id !== newNode.id))
        }
      }
    },
    [reactFlowInstance],
  )

  const onConnect = useCallback(
    async (params: Edge | Connection) => {
      if (!params.source || !params.target) return
      const sourceNode = nodes.find((node) => node.id === params.source)
      const targetNode = nodes.find((node) => node.id === params.target)

      // Nodes not found
      if (!sourceNode || !targetNode) {
        toast('Nodes not found', { type: 'error' })
        return
      }

      // Invalid connection if the nodes are of the same type or one of it is not transformation
      if (!isValidConnection(sourceNode, targetNode)) {
        toast('Invalid connection', { type: 'error' })
        return
      }

      const edgeId = `${params.source}-${params.target}`
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            id: edgeId,
            markerEnd: MARKER_SETTINGS,
            style: { stroke: '#A855F7' },
          },
          eds,
        ),
      )

      try {
        const result = await onNewConnection({
          source: { id: sourceNode.id, type: sourceNode.type as NodeType },
          target: { id: targetNode.id, type: targetNode.type as NodeType },
        })

        // If server returns error, revert changes
        if (!result) {
          setEdges((edges) => edges.filter((edge) => edge.id !== edgeId))
        }
      } catch {
        setEdges((edges) => edges.filter((edge) => edge.id !== edgeId))
      }
    },
    [setEdges, nodes],
  )

  const onEdgeUpdateStart = useCallback(() => {
    edgeUpdateSuccessful.current = false
  }, [])

  const onEdgeUpdate = useCallback(
    async (oldEdge: Edge, newConnection: Connection) => {
      const oldSourceNode = nodes.find((node) => node.id === oldEdge.source)
      const oldTargetNode = nodes.find((node) => node.id === oldEdge.target)

      const newSourceNode = nodes.find(
        (node) => node.id === newConnection.source,
      )
      const newTargetNode = nodes.find(
        (node) => node.id === newConnection.target,
      )

      if (!oldSourceNode || !oldTargetNode || !newSourceNode || !newTargetNode)
        return

      // Invalid connection if the nodes are of the same type or one of it is not transformation
      if (!isValidConnection(newSourceNode, newTargetNode)) {
        toast('Invalid connection', { type: 'error' })
        return
      }

      const oldEdges = [...edges]
      edgeUpdateSuccessful.current = true
      setEdges((els) => updateEdge(oldEdge, newConnection, els))

      const result = await onConnectionChanged({
        oldConnection: {
          source: {
            id: oldSourceNode.id,
            type: oldSourceNode.type as NodeType,
          },
          target: {
            id: oldTargetNode.id,
            type: oldTargetNode.type as NodeType,
          },
        },
        newConnection: {
          source: {
            id: newSourceNode.id,
            type: newSourceNode.type as NodeType,
          },
          target: {
            id: newTargetNode.id,
            type: newTargetNode.type as NodeType,
          },
        },
      })

      // If server returns error, revert changes
      if (!result) {
        setEdges(oldEdges)
      }
    },
    [],
  )

  const onEdgeUpdateEnd = useCallback(
    async (_: MouseEvent | TouchEvent, edge: Edge) => {
      if (!edgeUpdateSuccessful.current) {
        const sourceNode = nodes.find((node) => node.id === edge.source)
        const targetNode = nodes.find((node) => node.id === edge.target)

        // Nodes not found
        if (!sourceNode || !targetNode) {
          toast('Nodes not found', { type: 'error' })
          return
        }

        // Invalid connection if the nodes are of the same type or one of it is not transformation
        if (!isValidConnection(sourceNode, targetNode)) {
          toast('Invalid connection', { type: 'error' })
          return
        }

        const oldEdges = [...edges]

        setEdges((eds) => eds.filter((e) => e.id !== edge.id))

        edgeUpdateSuccessful.current = true

        const result = await onConnectionRemoved({
          source: {
            id: sourceNode.id,
            type: sourceNode.type as NodeType,
          },
          target: {
            id: targetNode.id,
            type: targetNode.type as NodeType,
          },
        })

        // If server returns error, revert changes
        if (!result) {
          setEdges(oldEdges)
        }
      }
    },
    [],
  )

  const onNodeDragStop = async (event: React.MouseEvent, node: Node) => {
    void onNodeMoved({
      id: node.id,
      type: node.type as NodeType,
      xCoordinate: node.position.x,
      yCoordinate: node.position.y,
    })
  }

  const onNodesDelete = async (nodes: Node[]) => {
    for (const node of nodes) {
      void handleDeleteNode({ id: node.id, type: node.type as NodeType })
    }
  }

  const handleDeleteNode = async (node: SimpleNode) => {
    const originalNodes = [...nodes]

    setNodes((prevNodes) => prevNodes.filter((nde) => nde.id !== node.id))

    const result = await onDeleteNode(node)

    if (!result) {
      setNodes(originalNodes)
    }
  }

  const onEdgesDelete = async (edges: Edge[]) => {
    for (const edge of edges) {
      void handleDeleteEdge(edge)
    }
  }

  const handleDeleteEdge = async (edge: Edge) => {
    const sourceNode = nodes.find((node) => node.id === edge.source)
    const targetNode = nodes.find((node) => node.id === edge.target)

    // Nodes not found
    if (!sourceNode || !targetNode) {
      toast('Nodes not found', { type: 'error' })
      return
    }

    // Invalid connection if the nodes are of the same type or one of it is not transformation
    if (!isValidConnection(sourceNode, targetNode)) {
      toast('Invalid connection', { type: 'error' })
      return
    }

    const oldEdges = [...edges]

    setEdges((eds) => eds.filter((e) => e.id !== edge.id))

    const result = await onConnectionRemoved({
      source: {
        id: sourceNode.id,
        type: sourceNode.type as NodeType,
      },
      target: {
        id: targetNode.id,
        type: targetNode.type as NodeType,
      },
    })

    // If server returns error, revert changes
    if (!result) {
      setEdges(oldEdges)
    }
  }

  const handleCopyNode = async (copiedNode: SimpleNode) => {
    const node = nodes.find((node) => node.id === copiedNode.id)

    // Node not found
    if (!node) {
      toast('Nodes not found', { type: 'error' })
      return
    }

    const originalNodes = [...nodes]
    const nodeName =
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      typeof node.data?.name === 'string' ? `${node.data.name} - copy` : 'Copy'

    const newNode: ReactFlowNode = {
      id: uuidv4(),
      type: node.type as NodeType,
      position: {
        x: node.position.x + COPIED_NODE_POSITION_DELTA,
        y: node.position.y + COPIED_NODE_POSITION_DELTA,
      },
      data: {
        name: nodeName,
      },
    }

    setNodes((prevNodes) => prevNodes.concat(newNode))

    const result = await onCopyNode({
      copiedNodeId: node.id,
      newNode: {
        id: newNode.id,
        type: newNode.type,
        xCoordinate: newNode.position.x,
        yCoordinate: newNode.position.y,
      },
    })

    if (!result) {
      setNodes(originalNodes)
    }
  }

  const handleClipboardNode = () => {
    if (selectedNode) {
      setCopiedNodeId(selectedNode.id)
    } else {
      toast('Select node to copy', { type: 'info' })
    }
  }

  const handlePasteNode = async () => {
    if (!reactFlowInstance || !copiedNodeId) return

    // reactFlowInstance.project was renamed to reactFlowInstance.screenToFlowPosition
    // and you don't need to subtract the reactFlowBounds.left/top anymore
    // details: https://reactflow.dev/whats-new/2023-11-10
    const position = reactFlowInstance.screenToFlowPosition({
      x: mouseLocation.x,
      y: mouseLocation.y,
    })

    const node = nodes.find((node) => node.id === copiedNodeId)

    // Node not found
    if (!node) {
      toast('Nodes not found', { type: 'error' })
      return
    }

    const originalNodes = [...nodes]
    const nodeName =
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      typeof node.data?.name === 'string' ? `${node.data.name} - copy` : 'Copy'

    const newNode: ReactFlowNode = {
      id: uuidv4(),
      type: node.type as NodeType,
      position: {
        x: position.x,
        y: position.y,
      },
      data: {
        name: nodeName,
      },
    }

    setNodes((prevNodes) => prevNodes.concat(newNode))

    const result = await onCopyNode({
      copiedNodeId: node.id,
      newNode: {
        id: newNode.id,
        type: newNode.type,
        xCoordinate: newNode.position.x,
        yCoordinate: newNode.position.y,
      },
    })

    if (!result) {
      setNodes(originalNodes)
    }
  }

  return (
    <div
      className="h-full w-full"
      ref={reactFlowWrapper}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'c' && e.ctrlKey) {
          handleClipboardNode()
        }
        if (e.key === 'v' && e.ctrlKey) {
          void handlePasteNode()
        }
      }}
    >
      <ReactFlow
        fitView
        nodeTypes={customNodes}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onEdgeUpdate={onEdgeUpdate}
        onEdgeUpdateStart={onEdgeUpdateStart}
        onEdgeUpdateEnd={onEdgeUpdateEnd}
        onNodeDragStop={onNodeDragStop}
        onNodesDelete={onNodesDelete}
        onEdgesDelete={onEdgesDelete}
        edgesUpdatable={!isLocked}
        edgesFocusable={!isLocked}
        nodesDraggable={!isLocked}
        nodesConnectable={!isLocked}
        nodesFocusable={!isLocked}
        panOnDrag={!isLocked}
        connectionLineStyle={{ stroke: '#A855F7' }}
        onMouseMove={(event) =>
          setMouseLocation({ x: event.clientX, y: event.clientY })
        }
        // Deleting through keyboard key triggered onNodesDelete and onEdgesDelete simultaneously, which caused 404 error in one of endpoints
        // because we delete edge when deleting node. We couldn't handle this properly (eg. by not calling delete edge in the case of keyboard event),
        // so we restrict deleting through keyboard key
        deleteKeyCode={null}
        // Accesibility disabled, because we didn't handle those events. For example, user could use arrows to move node, but we don't handle that currently
        disableKeyboardA11y
      >
        <Background />
        <CanvasControls
          isLocked={isLocked}
          toggleLocked={() => setIsLocked((prev) => !prev)}
          selectedNode={selectedNode}
          onDeleteNode={handleDeleteNode}
          selectedEdge={selectedEdge}
          onDeleteEdge={handleDeleteEdge}
          onCopyNode={handleCopyNode}
        />
      </ReactFlow>
    </div>
  )
}

export default Canvas
