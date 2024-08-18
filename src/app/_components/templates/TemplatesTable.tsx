'use client'

import { type TransformationTemplate } from '@prisma/client'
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

import { EyeIcon, TrashIcon } from '@heroicons/react/16/solid'
import { PlusIcon } from '@heroicons/react/16/solid'
import { Button } from '../catalyst/button'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '../elements/Icon'
import Link from 'next/link'
import DeleteTemplateModal from './DeleteTemplateModal'
import AddTemplateModal from './AddTemplateModal'

interface TemplatesTableProps {
  templates: TransformationTemplate[]
  count: number
}

const PAGE_SIZE = 20

const TemplatesTable: React.FC<TemplatesTableProps> = ({
  templates,
  count,
}) => {
  const [
    isAddTransformationTemplateModalOpen,
    setIsAddTransformationTemplateModalOpen,
  ] = useState(false)
  const [deletedTemplate, setDeletedTemplate] = useState<
    TransformationTemplate | undefined
  >()

  const router = useRouter()

  const handleTemplateCreated = (template: TransformationTemplate) => {
    setIsAddTransformationTemplateModalOpen(false)
    router.push(`/templates/${template.id}`)
  }

  const handleDeleteTemplate = (template: TransformationTemplate) => {
    setDeletedTemplate(template)
  }

  const handleTemplateDeleted = () => {
    setDeletedTemplate(undefined)
  }

  return (
    <>
      <div className="flex w-full justify-between">
        <h1 className="mb-6 text-base font-semibold">Tempaltes</h1>
        <Button
          className=""
          color="purple"
          onClick={() => setIsAddTransformationTemplateModalOpen(true)}
        >
          <PlusIcon />
          Add transformation
        </Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Template name</TableHeader>
            <TableHeader>Note</TableHeader>
            <TableHeader className="relative w-0">
              <span className="sr-only">Actions</span>
            </TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {templates.map((template) => (
            <TableRow key={template.id}>
              <TableCell className="font-medium">
                <Link
                  href={`/templates/${template.id}`}
                  className="cursor-pointer hover:underline"
                >
                  {template.name}
                </Link>
              </TableCell>
              <TableCell>
                <div className="-mx-3 -my-1.5 flex gap-4 sm:-mx-2.5">
                  <Link href={`/templates/${template.id}`}>
                    <Icon size="md">
                      <EyeIcon />
                    </Icon>
                  </Link>
                  <Icon size="md">
                    <TrashIcon onClick={() => handleDeleteTemplate(template)} />
                  </Icon>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/** TODO paginations */}
      {count > PAGE_SIZE ? (
        <Pagination className="mt-6 ">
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
      ) : null}

      {isAddTransformationTemplateModalOpen ? (
        <AddTemplateModal
          onClose={() => setIsAddTransformationTemplateModalOpen(false)}
          onCreated={handleTemplateCreated}
        />
      ) : null}

      {deletedTemplate && (
        <DeleteTemplateModal
          onCancel={() => setDeletedTemplate(undefined)}
          onDeleted={handleTemplateDeleted}
          templateId={deletedTemplate.id}
          templateName={deletedTemplate.name}
        />
      )}
    </>
  )
}

export default TemplatesTable
