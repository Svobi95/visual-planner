'use client'
import React, { useEffect, useState } from 'react'
import LeftMenuWrapper from './leftMenu/LeftMenuWrapper'
import RightMenuWrapper from './rightMenu/RightMenuWrapper'
import Canvas from './Canvas'
import { type UnassignedDigitalEntity } from '@prisma/client'
import {
  getAllEdgesFromTransformations,
  getAllNodesFromTransformations,
  getAllNodesFromUnassignedEntities,
} from '~/utils/canvas-utils'
import {
  type NodeType,
  type TransformationWithInputsAndOutputs,
} from '../../../types/types'
import { api } from '~/trpc/react'
import { toast } from 'react-toastify'
import TransformationDetailRightMenu from './rightMenu/TransformationDetailRightMenu'
import FormDetailRightMenu from './rightMenu/FormDetailRightMenu'
import FileDetailRightMenu from './rightMenu/FileDetailRightMenu'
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
import { useRouter } from 'next/navigation'

interface PlanCanvasProps {
  planId: string | null
  transformationTemplateId: string | null
  unasignedEntities: UnassignedDigitalEntity[]
  transformations: TransformationWithInputsAndOutputs[]
  leftMenuContent: React.ReactNode
}

const PlanCanvas: React.FC<PlanCanvasProps> = ({
  planId,
  transformationTemplateId,
  unasignedEntities,
  transformations,
  leftMenuContent,
}) => {
  const [selectedNode, setSelectedNode] = useState<
    { id: string; type: NodeType } | undefined
  >(undefined)
  const router = useRouter()
  const apiUtils = api.useUtils()

  useEffect(() => {
    return () => {
      if (planId) {
        void apiUtils.plan.getSingle.invalidate({ id: planId })
        router.refresh()
      }

      if (transformationTemplateId) {
        void apiUtils.template.getSingleTransformationTemplate.invalidate({
          id: transformationTemplateId,
        })
        router.refresh()
      }
    }
  }, [])

  const createTransformationMutation = api.transformation.create.useMutation()
  const createFromTemplateTransformationMutation =
    api.transformation.createFromTemplate.useMutation()
  const createUnassignedEntityMutation =
    api.plan.addUnassignedEntity.useMutation()

  const updateTransformationCoordinatesMutation =
    api.transformation.updateCoordinates.useMutation()
  const updateEnityCoordinatesMutation =
    api.plan.updateCoordinatesOfEntity.useMutation()

  const addInputMutation = api.transformation.addInput.useMutation()
  const addOutputMutation = api.transformation.addOutput.useMutation()
  const connectTwoTransformationsMutation =
    api.transformation.connectTransformations.useMutation()

  const updateInputMutation = api.transformation.updateInput.useMutation()
  const updateOutputMutation = api.transformation.updateOutput.useMutation()

  const changeConnectedTransformationOutputMutation =
    api.transformation.changeConnectedTransformationOutput.useMutation()
  const changeConnectedTransformationInputMutation =
    api.transformation.changeConnectedTransformationInput.useMutation()

  // These 2 are used when original connection is transformation to transformation and changing to digital entity
  const changeTransformationOutputToEntityOutputMutation =
    api.transformation.changeConnectedTransformationOutputToEntity.useMutation()
  const changeTransformationInputToEntityInputMutation =
    api.transformation.changeConnectedTransformationInputToEntity.useMutation()

  const updateEntityToNewInputMutation =
    api.transformation.updateEntityToNewInput.useMutation()
  const updateEntityToNewOutputMutation =
    api.transformation.updateEntityToNewOutput.useMutation()

  const removeInputMutation = api.transformation.removeInput.useMutation()
  const removeOutputMutation = api.transformation.removeOuput.useMutation()
  const removeTransformationConnectionMutation =
    api.transformation.removeTransformationConnection.useMutation()

  const copyEntityMutation = api.digital.copy.useMutation()
  const copyTransformationMutation = api.transformation.copy.useMutation()

  const deleteEntityMutation = api.digital.delete.useMutation()
  const deleteTransformationMutation = api.transformation.delete.useMutation()

  const onNodeTemplateAdded = async (
    data: NodeAddedTemplateData,
  ): Promise<
    { transformations: TransformationWithInputsAndOutputs[] } | false
  > => {
    try {
      if (!planId) {
        throw 'No plan Id'
      }

      const result = await createFromTemplateTransformationMutation.mutateAsync(
        {
          planId: planId,
          transformationTemplateId: data.transformationTemplateId,
          xCoordinate: data.xCoordinate,
          yCoordinate: data.yCoordinate,
        },
      )

      return { transformations: result }
    } catch {
      toast('Something went wrong', { type: 'error' })
      return false
    }
  }

  const onNodeAdded = async (data: NodeAddedData): Promise<boolean> => {
    if (data.type === 'transformation') {
      try {
        await createTransformationMutation.mutateAsync({
          id: data.id,
          name: data.name,
          planId: planId,
          transformationTemplateId: transformationTemplateId,
          xCoordinate: data.xCoordinate,
          yCoordinate: data.yCoordinate,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    } else {
      try {
        await createUnassignedEntityMutation.mutateAsync({
          planId: planId,
          transformationTemplateId: transformationTemplateId,
          entityId: data.id,
          entityName: data.name,
          entityXCoordinate: data.xCoordinate,
          entityYCoordinate: data.yCoordinate,
          entityType: data.type === 'file' ? 'File' : 'Form',
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }
  }

  const onNodeMoved = async (data: NodeMovedData): Promise<boolean> => {
    if (data.type === 'transformation') {
      try {
        await updateTransformationCoordinatesMutation.mutateAsync({
          id: data.id,
          xCoordinate: data.xCoordinate,
          yCoordinate: data.yCoordinate,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    } else {
      try {
        await updateEnityCoordinatesMutation.mutateAsync({
          id: data.id,
          entityType: data.type,
          xCoordinate: data.xCoordinate,
          yCoordinate: data.yCoordinate,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }
  }

  const onNewConnection = async (data: NewConnectionData): Promise<boolean> => {
    // Create output for transformation
    if (
      data.source.type === 'transformation' &&
      data.target.type !== 'transformation'
    ) {
      try {
        await addOutputMutation.mutateAsync({
          transformationId: data.source.id,
          outputEntityId: data.target.id,
          outputEntityType: data.target.type,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }

    // Create input for transformation
    if (
      data.target.type === 'transformation' &&
      data.source.type !== 'transformation'
    ) {
      try {
        await addInputMutation.mutateAsync({
          transformationId: data.target.id,
          inputEntityId: data.source.id,
          inputEntityType: data.source.type,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }

    // Connect two transformations
    if (
      data.target.type === 'transformation' &&
      data.source.type === 'transformation'
    ) {
      try {
        await connectTwoTransformationsMutation.mutateAsync({
          inputTransformationId: data.target.id,
          outputTransformationId: data.source.id,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }

    return false
  }

  const onConnectionChanged = async (
    data: ChangedConnectionData,
  ): Promise<boolean> => {
    // This method tirggers, when user drags arrow to another node
    // so that means that either the source node or the target node are going to be the same
    const isSameSource =
      data.oldConnection.source.id === data.newConnection.source.id

    if (isSameSource) {
      if (
        data.newConnection.source.type === 'transformation' &&
        data.newConnection.target.type === 'transformation'
      ) {
        try {
          await changeConnectedTransformationOutputMutation.mutateAsync({
            inputTransformationId: data.newConnection.source.id,
            oldOutputId: data.oldConnection.target.id,
            oldOutputType: data.oldConnection.target.type,
            newOutputTransformationId: data.newConnection.target.id,
          })
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }

        return true
      } else if (
        data.oldConnection.source.type === 'transformation' &&
        data.oldConnection.target.type === 'transformation'
      ) {
        try {
          await changeTransformationOutputToEntityOutputMutation.mutateAsync({
            transformationId: data.newConnection.source.id,
            oldTransformationId: data.oldConnection.target.id,
            newEntityId: data.newConnection.target.id,
          })
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }

        return true
      }
      // If source is the same and source type is transformation, update transformation output to new entity
      else if (data.newConnection.source.type === 'transformation') {
        try {
          await updateOutputMutation.mutateAsync({
            newEntityId: data.newConnection.target.id,
            newEntityType: data.newConnection.target.type as 'file' | 'form',
            oldEntityId: data.oldConnection.target.id,
            oldEntityType: data.oldConnection.target.type as 'file' | 'form',
            transformationId: data.newConnection.source.id,
          })
          return true
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }
      }
      // If source is the same and source type isn't transformation, update the entity to another transformation input
      else {
        try {
          await updateEntityToNewInputMutation.mutateAsync({
            inputEntityId: data.newConnection.source.id,
            inputEntityType: data.newConnection.source.type,
            newTransformationId: data.newConnection.target.id,
            oldTransformationId: data.oldConnection.target.id,
          })
          return true
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }
      }
    } else {
      if (
        data.newConnection.source.type === 'transformation' &&
        data.newConnection.target.type === 'transformation'
      ) {
        try {
          await changeConnectedTransformationInputMutation.mutateAsync({
            outputTransformationId: data.newConnection.target.id,
            oldInputId: data.oldConnection.source.id,
            oldInputType: data.oldConnection.source.type,
            newInputTransformationId: data.newConnection.source.id,
          })
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }
        return true
      } else if (
        data.oldConnection.source.type === 'transformation' &&
        data.oldConnection.target.type === 'transformation'
      ) {
        try {
          await changeTransformationInputToEntityInputMutation.mutateAsync({
            transformationId: data.newConnection.target.id,
            oldTransformationId: data.oldConnection.source.id,
            newEntityId: data.newConnection.source.id,
          })
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }

        return true
      }
      // If target is the same and target type is transformation, update transformation input to new entity
      else if (data.newConnection.target.type === 'transformation') {
        try {
          await updateInputMutation.mutateAsync({
            newEntityId: data.newConnection.source.id,
            newEntityType: data.newConnection.source.type as 'file' | 'form',
            oldEntityId: data.oldConnection.source.id,
            oldEntityType: data.oldConnection.source.type as 'file' | 'form',
            transformationId: data.newConnection.target.id,
          })
          return true
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }
      }
      // If target is the same and target type isn't transformation, update the entity to another transformation output
      else {
        try {
          await updateEntityToNewOutputMutation.mutateAsync({
            outputEntityId: data.newConnection.target.id,
            outputEntityType: data.newConnection.target.type,
            newTransformationId: data.newConnection.source.id,
            oldTransformationId: data.oldConnection.source.id,
          })
          return true
        } catch {
          toast('Something went wrong', { type: 'error' })
          return false
        }
      }
    }
  }

  const onConnectionRemoved = async (data: RemovedConnectionData) => {
    if (
      data.source.type === 'transformation' &&
      data.target.type !== 'transformation'
    ) {
      try {
        await removeOutputMutation.mutateAsync({
          transformationId: data.source.id,
          outputEntityId: data.target.id,
          outputEntityType: data.target.type,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }

    if (
      data.target.type === 'transformation' &&
      data.source.type !== 'transformation'
    ) {
      try {
        await removeInputMutation.mutateAsync({
          transformationId: data.target.id,
          inputEntityId: data.source.id,
          inputEntityType: data.source.type,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }

    if (
      data.target.type === 'transformation' &&
      data.source.type === 'transformation'
    ) {
      try {
        await removeTransformationConnectionMutation.mutateAsync({
          inputTransformationId: data.target.id,
          outputTransformationId: data.source.id,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }

    return false
  }

  const onNodeSelectionChange = (node: SimpleNode | undefined) => {
    if (!node) {
      setSelectedNode(undefined)
      return
    }

    setSelectedNode({ id: node.id, type: node.type })
  }

  const onDeleteNode = async (node: SimpleNode) => {
    if (node.type === 'transformation') {
      try {
        await deleteTransformationMutation.mutateAsync({ id: node.id })
        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    } else {
      try {
        await deleteEntityMutation.mutateAsync({ id: node.id })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }
  }

  const onCopyNode = async (data: CopyNodeData) => {
    if (data.newNode.type === 'transformation') {
      try {
        await copyTransformationMutation.mutateAsync({
          copiedId: data.copiedNodeId,
          newId: data.newNode.id,
          xCoordinate: data.newNode.xCoordinate,
          yCoordinate: data.newNode.yCoordinate,
        })
        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    } else {
      try {
        await copyEntityMutation.mutateAsync({
          copiedId: data.copiedNodeId,
          newId: data.newNode.id,
          planId: planId,
          transformationTemplateId: transformationTemplateId,
          xCoordinate: data.newNode.xCoordinate,
          yCoordinate: data.newNode.yCoordinate,
        })

        return true
      } catch {
        toast('Something went wrong', { type: 'error' })
        return false
      }
    }
  }

  return (
    <div className="flex max-h-[calc(100%-52px)] flex-1 border-t border-border-primary">
      <LeftMenuWrapper>{leftMenuContent}</LeftMenuWrapper>
      <div className="flex-1">
        <Canvas
          defaultNodes={[
            ...getAllNodesFromTransformations(transformations),
            ...getAllNodesFromUnassignedEntities(unasignedEntities),
          ]}
          defaultEdges={getAllEdgesFromTransformations(transformations)}
          onNodeAdded={onNodeAdded}
          onNodeTemplateAdded={onNodeTemplateAdded}
          onNodeMoved={onNodeMoved}
          onNewConnection={onNewConnection}
          onConnectionChanged={onConnectionChanged}
          onConnectionRemoved={onConnectionRemoved}
          onNodeSelectionChange={onNodeSelectionChange}
          onDeleteNode={onDeleteNode}
          onCopyNode={onCopyNode}
        />
      </div>
      {selectedNode && (
        <RightMenuWrapper>
          {selectedNode.type === 'transformation' && (
            <TransformationDetailRightMenu
              key={selectedNode.id}
              transformationId={selectedNode.id}
              allowCreatingTemplate={planId !== null}
            />
          )}
          {selectedNode.type === 'form' && (
            <FormDetailRightMenu
              key={selectedNode.id}
              formId={selectedNode.id}
            />
          )}
          {selectedNode.type === 'file' && (
            <FileDetailRightMenu
              key={selectedNode.id}
              fileId={selectedNode.id}
            />
          )}
        </RightMenuWrapper>
      )}
    </div>
  )
}

export default PlanCanvas
