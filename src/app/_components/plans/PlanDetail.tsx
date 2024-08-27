'use client'

import {
  type UnassignedDigitalEntity,
  type PlanDefinition,
} from '@prisma/client'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'
import { Icon } from '../elements/Icon'
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  ChevronDownIcon,
  TrashIcon,
} from '@heroicons/react/16/solid'
import { useRouter } from 'next/navigation'
import { Text } from '../catalyst/text'
import { useState } from 'react'
import DeletePlanModal from './DeletePlanModal'
import { api } from '~/trpc/react'
import { toast } from 'react-toastify'
import PlanCanvas from '../canvas/PlanCanvas'
import { type TransformationWithInputsAndOutputs } from '~/types/types'
import InvisibleInput from '../elements/InvisibleInput'
import { downloadFile } from '~/utils/common-utils'
import PlanLeftMenuContent from '../canvas/leftMenu/PlanLeftMenuContent'

interface PlanDetailProps {
  plan: PlanDefinition & {
    planDefinitionUnassignedDigitalEntities: UnassignedDigitalEntity[]
    transformationDefinitions: TransformationWithInputsAndOutputs[]
  }
}
const PlanDetail: React.FC<PlanDetailProps> = ({ plan }) => {
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const router = useRouter()
  const apiUtils = api.useUtils()

  const downloadPlanMutation = api.plan.download.useMutation({
    onSuccess(data) {
      downloadFile({
        data: JSON.stringify(data),
        fileName: `plan_export_${data.name}.json`,
        fileType: 'application/json',
      })
    },
  })

  const updatePlanMutation = api.plan.update.useMutation({
    onSuccess: async () => {
      void apiUtils.plan.getSingle.invalidate({ id: plan.id })
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const handleBackToProjectOverview = () => {
    router.push(`/projects/${plan.projectId}`)
  }

  const handlePlanDeleted = () => {
    setIsDeleteModalVisible(false)
    router.push(`/projects/${plan.projectId}`)
  }

  const handleSaveNewName = async (newValue: string): Promise<void> => {
    await updatePlanMutation.mutateAsync({
      id: plan.id,
      name: newValue,
    })

    return
  }

  const handleExportPlan = async () => {
    downloadPlanMutation.mutate({ id: plan.id })
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-row justify-between px-6 py-2">
        <div className="flex items-center gap-4">
          <Icon size="md">
            <ArrowLeftIcon
              className="text-content-secondary"
              onClick={handleBackToProjectOverview}
            />
          </Icon>
          <InvisibleInput
            value={plan.name}
            onSaveValue={handleSaveNewName}
            isLoading={updatePlanMutation.isLoading}
          />
        </div>

        <div className="flex items-center gap-6">
          <Text className="text-sm font-normal text-content-secondary">
            Last edited {plan.lastEditedAt.toLocaleString()}
          </Text>
          <Dropdown>
            <DropdownButton color="light" aria-label="More options">
              Options
              <ChevronDownIcon />
            </DropdownButton>
            <DropdownMenu anchor="bottom end">
              <DropdownItem onClick={handleExportPlan}>
                <Icon size="md">
                  <ArrowTopRightOnSquareIcon />
                </Icon>
                <span className="ml-2">Export</span>
              </DropdownItem>
              <DropdownItem onClick={() => setIsDeleteModalVisible(true)}>
                <Icon size="md">
                  <TrashIcon />
                </Icon>
                <span className="ml-2">Delete</span>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      <PlanCanvas
        planId={plan.id}
        transformationTemplateId={null}
        transformations={plan.transformationDefinitions}
        unasignedEntities={plan.planDefinitionUnassignedDigitalEntities}
        leftMenuContent={<PlanLeftMenuContent />}
      />
      {isDeleteModalVisible && (
        <DeletePlanModal
          onCancel={() => setIsDeleteModalVisible(false)}
          onDeleted={handlePlanDeleted}
          planId={plan.id}
          planName={plan.name}
        />
      )}
    </div>
  )
}

export default PlanDetail
