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

interface ProjectOverviewProps {
  project: Project
}
const ProjectOverview: React.FC<ProjectOverviewProps> = ({ project }) => {
  const router = useRouter()

  const handleBackToProjects = () => {
    router.push('/projects')
  }
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-row justify-between  pb-6">
        <div className="flex items-center gap-4">
          <Icon size="md">
            <ArrowLeftIcon onClick={handleBackToProjects} />
          </Icon>
          <Text className="!sm:text-2xl text-xl">#XX {project.name}</Text>
          <Dropdown>
            <DropdownButton plain aria-label="More options">
              {project.status}
              <Icon size="md">
                <ChevronRightIcon />
              </Icon>
            </DropdownButton>
            <DropdownMenu anchor="right start">
              <DropdownItem>{ProjectStatus.Draft}</DropdownItem>
              <DropdownItem>{ProjectStatus.ToApprove}</DropdownItem>
              <DropdownItem>{ProjectStatus.InProgress}</DropdownItem>
              <DropdownItem>{ProjectStatus.Done}</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        <Dropdown>
          <DropdownButton plain aria-label="More options">
            Options
            <ChevronDownIcon />
          </DropdownButton>
          <DropdownMenu anchor="bottom end">
            <DropdownItem>Delete</DropdownItem>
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
              <div className="rounded bg-background-primary-default p-2 text-content-secondary">
                <Icon size={'md'}>
                  <PencilIcon />
                </Icon>
              </div>
            }
          ></Card>
        </div>
      </div>
    </div>
  )
}

export default ProjectOverview
