'use client'

import { type Project } from '@prisma/client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../catalyst/table'
import {
  Pagination,
  PaginationGap,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
} from '../catalyst/pagination'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'
import { EllipsisHorizontalIcon } from '@heroicons/react/16/solid'
import { PlusIcon } from '@heroicons/react/16/solid'
import { Button } from '../catalyst/button'
import ProjectModal from './ProjectModal'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface ProjectsTableProps {
  projects: Project[]
}

const ProjectsTable: React.FC<ProjectsTableProps> = ({ projects }) => {
  const router = useRouter()
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)

  const handleProjectCreated = (project: Project) => {
    setIsProjectModalOpen(false)
    router.push(`/projects/${project.id}`)
  }

  const handleViewProject = (project: Project) => {
    router.push(`/projects/${project.id}`)
  }

  return (
    <>
      <div className="flex w-full justify-between">
        <h1 className="mb-6 text-base font-semibold">Projects</h1>
        <Button
          className=""
          color="purple"
          onClick={() => setIsProjectModalOpen(true)}
        >
          <PlusIcon />
          Add project
        </Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Name</TableHeader>
            <TableHeader>Description</TableHeader>
            <TableHeader className="relative w-0">
              <span className="sr-only">Actions</span>
            </TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id}>
              <TableCell className="font-medium">{project.name}</TableCell>
              <TableCell>{project.description}</TableCell>
              <TableCell>
                <div className="-mx-3 -my-1.5 sm:-mx-2.5">
                  <Dropdown>
                    <DropdownButton plain aria-label="More options">
                      <EllipsisHorizontalIcon />
                    </DropdownButton>
                    <DropdownMenu anchor="bottom end">
                      <DropdownItem onClick={() => handleViewProject(project)}>
                        View
                      </DropdownItem>
                      <DropdownItem>Delete</DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination className="mt-6">
        <PaginationPrevious href="?page=2" />
        <PaginationList>
          <PaginationPage href="?page=1">1</PaginationPage>
          <PaginationPage href="?page=2">2</PaginationPage>
          <PaginationPage href="?page=3" current>
            3
          </PaginationPage>
          <PaginationPage href="?page=4">4</PaginationPage>
          <PaginationGap />
          <PaginationPage href="?page=65">65</PaginationPage>
          <PaginationPage href="?page=66">66</PaginationPage>
        </PaginationList>
        <PaginationNext href="?page=4" />
      </Pagination>
      {isProjectModalOpen ? (
        <ProjectModal
          onClose={() => setIsProjectModalOpen(false)}
          onCreated={handleProjectCreated}
        />
      ) : null}
    </>
  )
}

export default ProjectsTable
