'use client'

import { type PlanDefinition } from '@prisma/client'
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
import DeletePlanModal from './DeletePlanModal'
import { api } from '~/trpc/react'
import { LoadingSpinner } from '../elements/LoadingSpinner'
import { toast } from 'react-toastify'
import Canvas from '../canvas/Canvas'
import PlanLeftMenuContent from './PlanLeftMenuContent'
import PlanRightMenuContent from './PlanRightMenuContent'
import LeftMenuWrapper from '../canvas/LeftMenuWrapper'
import RightMenuWrapper from '../canvas/RightMenuWrapper'

interface PlanDetailProps {
  plan: PlanDefinition
}
const PlanDetail: React.FC<PlanDetailProps> = ({ plan }) => {
  const [isEditingName, setIsEditingname] = useState(false)
  const [updatedName, setUpdatedName] = useState('')
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const [isRightMenuVisible, setIsRightMenuVisible] = useState(false)
  const router = useRouter()
  const apiUtils = api.useUtils()

  const updatePlanMutation = api.plan.update.useMutation({
    onSuccess: async () => {
      void apiUtils.plan.getSingle.invalidate({ id: plan.id })
      router.refresh()
      setIsEditingname(false)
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

  const handleSaveNewName = () => {
    updatePlanMutation.mutate({ id: plan.id, name: updatedName })
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-row justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Icon size="md">
            <ArrowLeftIcon
              className="text-content-secondary"
              onClick={handleBackToProjectOverview}
            />
          </Icon>
          {isEditingName ? (
            <>
              <input
                name="name"
                className="!sm:text-2xl !border-0 bg-transparent p-0 text-xl text-content-primary !outline-none !ring-0 dark:text-content-primary"
                value={updatedName}
                onChange={(event) => setUpdatedName(event.target.value)}
                onBlur={handleSaveNewName}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleSaveNewName()
                  }
                }}
                disabled={updatePlanMutation.isLoading}
                autoFocus
                onFocus={(e) => {
                  e.target.select()
                }}
              />
              {updatePlanMutation.isLoading && (
                <Icon size="md">
                  <LoadingSpinner />
                </Icon>
              )}
            </>
          ) : (
            <Text
              className="!sm:text-2xl text-xl"
              onClick={() => {
                setUpdatedName(plan.name)
                setIsEditingname(true)
              }}
            >
              {plan.name}
            </Text>
          )}
        </div>

        <div className="flex items-center gap-6">
          <Text className="font-normal text-content-secondary">
            Last edited {plan.lastEditedAt.toLocaleString()}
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

      <div className="flex flex-1 border-t border-border-primary">
        <LeftMenuWrapper>
          <PlanLeftMenuContent />
        </LeftMenuWrapper>
        <div className="flex-1">
          <Canvas onShowRightMenu={() => setIsRightMenuVisible(true)} />
        </div>
        {isRightMenuVisible && (
          <RightMenuWrapper>
            <PlanRightMenuContent
              type="transformation"
              data={{
                id: 'test',
                name: 'transformation',
                planDefinitionId: 'test',
                externalId: 'test',
                stationId: 'test',
              }}
            />
          </RightMenuWrapper>
        )}
      </div>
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
