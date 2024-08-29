'use client'

import {
  type TransformationTemplate,
  type UnassignedDigitalEntity,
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
  ChevronDownIcon,
  TrashIcon,
} from '@heroicons/react/16/solid'
import { useRouter } from 'next/navigation'
import { Text } from '../catalyst/text'
import { useState } from 'react'
import { api } from '~/trpc/react'
import { toast } from 'react-toastify'
import PlanCanvas from '../canvas/PlanCanvas'
import { type TransformationWithInputsAndOutputs } from '~/types/types'
import InvisibleInput from '../elements/InvisibleInput'
import DeleteTemplateModal from './DeleteTemplateModal'
import TransformationTemplateLeftMenuContent from '../canvas/leftMenu/TansformationTemplateLeftMenuContent'

interface TemplateDetailProps {
  template: TransformationTemplate & {
    unassignedDigitalEntities: UnassignedDigitalEntity[]
    transformationDefinitions: TransformationWithInputsAndOutputs[]
  }
}
const TemplateDetail: React.FC<TemplateDetailProps> = ({ template }) => {
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

  const router = useRouter()
  const apiUtils = api.useUtils()

  const handleBackToTemplatesList = () => {
    router.push(`/templates`)
  }

  const updateTemplateMutation = api.template.update.useMutation({
    onSuccess: async () => {
      void apiUtils.plan.getSingle.invalidate({ id: template.id })
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const handleSaveNewName = async (newValue: string): Promise<void> => {
    await updateTemplateMutation.mutateAsync({
      id: template.id,
      name: newValue,
    })

    return
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-row justify-between px-6 py-2">
        <div className="flex items-center gap-4">
          <Icon size="md">
            <ArrowLeftIcon
              className="text-content-secondary"
              onClick={handleBackToTemplatesList}
            />
          </Icon>
          <InvisibleInput
            value={template.name}
            onSaveValue={handleSaveNewName}
            isLoading={updateTemplateMutation.isLoading}
          />
        </div>

        <div className="flex items-center gap-6">
          <Text className="font-normal text-content-secondary">
            Last edited {template.lastEditedAt.toLocaleString()}
          </Text>
          <Dropdown>
            <DropdownButton color="light" aria-label="More options">
              Options
              <ChevronDownIcon />
            </DropdownButton>
            <DropdownMenu anchor="bottom end">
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
        planId={null}
        transformationTemplateId={template.id}
        unasignedEntities={template.unassignedDigitalEntities}
        transformations={template.transformationDefinitions}
        leftMenuContent={<TransformationTemplateLeftMenuContent />}
      />

      {isDeleteModalVisible && (
        <DeleteTemplateModal
          onCancel={() => setIsDeleteModalVisible(false)}
          onDeleted={handleBackToTemplatesList}
          templateId={template.id}
          templateName={template.name}
        />
      )}
    </div>
  )
}

export default TemplateDetail
