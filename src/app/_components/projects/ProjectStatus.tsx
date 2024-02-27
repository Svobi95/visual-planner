import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'
import ProjectStatusBadge from './ProjectStatusBadge'
import { Icon } from '../elements/Icon'
import { ChevronRightIcon } from '@heroicons/react/16/solid'
import {
  type Project,
  ProjectStatus as ProjectStatusType,
} from '@prisma/client'
import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

interface ProjectStatusProps {
  project: Project
}

const ProjectStatus: React.FC<ProjectStatusProps> = ({ project }) => {
  const router = useRouter()
  const apiUtils = api.useUtils()

  const updateStatusMutation = api.project.updateStatus.useMutation({
    onSuccess: () => {
      void apiUtils.project.invalidate()
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const handleUpdateStatus = (status: ProjectStatusType) => {
    updateStatusMutation.mutate({ status, id: project.id })
  }

  return (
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
          onClick={() => handleUpdateStatus(ProjectStatusType.Draft)}
        >
          {ProjectStatusType.Draft}
        </DropdownItem>
        <DropdownItem
          onClick={() => handleUpdateStatus(ProjectStatusType.ToApprove)}
        >
          {ProjectStatusType.ToApprove}
        </DropdownItem>
        <DropdownItem
          onClick={() => handleUpdateStatus(ProjectStatusType.InProgress)}
        >
          {ProjectStatusType.InProgress}
        </DropdownItem>
        <DropdownItem
          onClick={() => handleUpdateStatus(ProjectStatusType.Done)}
        >
          {ProjectStatusType.Done}
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
}

export default ProjectStatus
