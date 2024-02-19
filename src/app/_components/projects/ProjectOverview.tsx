'use client'

import { type Project, ProjectStatus } from '@prisma/client'
import { Text } from '../catalyst/text'
import { Icon } from '../elements/Icon'
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  PencilIcon,
  PlusIcon,
} from '@heroicons/react/16/solid'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'
import Card from '../elements/Card'
import { Button } from '../catalyst/button'
import { useRouter } from 'next/navigation'
import ProjectStatusBadge from './ProjectStatusBadge'
import EditProjectModal from './EditProjectModal'
import { useState } from 'react'
import DeleteProjectModal from './DeleteProjectModal'
import { api } from '~/trpc/react'

interface ProjectOverviewProps {
  project: Project
}
const ProjectOverview: React.FC<ProjectOverviewProps> = ({ project }) => {
  const [isEditModalVisible, setIsEditModalVisible] = useState(false)
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const router = useRouter()
  const apiUtils = api.useUtils()

  const updateStatusMutation = api.project.updateStatus.useMutation({
    onSuccess: () => {
      void apiUtils.project.invalidate()
      router.refresh()
    },
  })

  const handleBackToProjects = () => {
    router.push('/projects')
  }

  const handleProjectUpdated = () => {
    setIsEditModalVisible(false)
  }
  const handleProjectDeleted = () => {
    setIsEditModalVisible(false)

    router.push('/projects')
  }

  const handleUpdateStatus = (status: ProjectStatus) => {
    updateStatusMutation.mutate({ status, id: project.id })
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-row justify-between  pb-6">
        <div className="flex items-center gap-4">
          <Icon size="md">
            <ArrowLeftIcon onClick={handleBackToProjects} />
          </Icon>
          <Text className="!sm:text-2xl text-xl">
            #{project.visibleId} {project.name}
          </Text>
          <Dropdown>
            <DropdownButton plain aria-label="More options">
              <ProjectStatusBadge
                status={project.status}
                icon={
                  <Icon size="md">
                    <ChevronRightIcon />
                  </Icon>
                }
              />
            </DropdownButton>
            <DropdownMenu anchor="right start">
              <DropdownItem
                onClick={() => handleUpdateStatus(ProjectStatus.Draft)}
              >
                {ProjectStatus.Draft}
              </DropdownItem>
              <DropdownItem
                onClick={() => handleUpdateStatus(ProjectStatus.ToApprove)}
              >
                {ProjectStatus.ToApprove}
              </DropdownItem>
              <DropdownItem
                onClick={() => handleUpdateStatus(ProjectStatus.InProgress)}
              >
                {ProjectStatus.InProgress}
              </DropdownItem>
              <DropdownItem
                onClick={() => handleUpdateStatus(ProjectStatus.Done)}
              >
                {ProjectStatus.Done}
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        <Dropdown>
          <DropdownButton plain aria-label="More options">
            Options
            <ChevronDownIcon />
          </DropdownButton>
          <DropdownMenu anchor="bottom end">
            <DropdownItem onClick={() => setIsDeleteModalVisible(true)}>
              Delete
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
      <div className="flex flex-1 flex-col gap-10 sm:flex-row">
        <div className="flex flex-1 flex-col gap-10">
          <Card
            title="Plans"
            titleSuffix={
              <>
                <Button color="purple">
                  <Icon size={'md'}>
                    <PlusIcon />
                  </Icon>
                  Add plan
                </Button>
              </>
            }
          ></Card>
          <Card
            title="Plan executions"
            titleSuffix={
              <div className="rounded bg-background-primary-default p-2 text-content-secondary">
                <Icon size={'md'}>
                  <PencilIcon />
                </Icon>
              </div>
            }
          ></Card>
        </div>
        <div className="h-full flex-1 sm:max-w-[350px]">
          <Card
            title={project.name}
            className="h-full"
            titleSuffix={
              <div
                className="rounded bg-background-primary-default p-2 text-content-secondary"
                onClick={() => setIsEditModalVisible(true)}
              >
                <Icon size={'md'}>
                  <PencilIcon />
                </Icon>
              </div>
            }
          >
            <div className="p-4">
              <Text className="font-medium">
                Created {project.createdAt.toLocaleDateString()}
              </Text>
              <Text className="mt-6 font-medium text-content-secondary">
                {project.description}
              </Text>
            </div>
          </Card>
        </div>
      </div>

      {isEditModalVisible && (
        <EditProjectModal
          data={project}
          onClose={() => setIsEditModalVisible(false)}
          onUpdated={handleProjectUpdated}
        />
      )}

      {isDeleteModalVisible && (
        <DeleteProjectModal
          onCancel={() => setIsDeleteModalVisible(false)}
          onDeleted={handleProjectDeleted}
          projectId={project.id}
          projectName={project.name}
        />
      )}
    </div>
  )
}

export default ProjectOverview
