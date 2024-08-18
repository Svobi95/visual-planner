'use client'

import {
  Alert,
  AlertActions,
  AlertDescription,
  AlertTitle,
} from '../catalyst/alert'
import { Button } from '../catalyst/button'
import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

interface DeleteTemplateModalProps {
  templateId: string
  templateName: string
  onDeleted: () => void
  onCancel: () => void
}

const DeleteTemplateModal: React.FC<DeleteTemplateModalProps> = ({
  onDeleted,
  onCancel,
  templateId,
  templateName,
}) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const deleteTemplateMutation = api.template.delete.useMutation({
    onSuccess: () => {
      void apiUtils.template.invalidate()
      router.refresh()
      onDeleted()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const handleConfirmDelete = () => {
    deleteTemplateMutation.mutate({ id: templateId })
  }

  return (
    <Alert open onClose={() => onCancel}>
      <AlertTitle>
        Are you sure you want to delete template {templateName}?
      </AlertTitle>
      <AlertDescription>
        This actions can&apos;t be reverted and data will be lost.
      </AlertDescription>
      <AlertActions>
        <Button
          plain
          onClick={() => onCancel()}
          loading={deleteTemplateMutation.isLoading}
        >
          Cancel
        </Button>
        <Button
          color="red"
          onClick={handleConfirmDelete}
          loading={deleteTemplateMutation.isLoading}
        >
          Delete
        </Button>
      </AlertActions>
    </Alert>
  )
}

export default DeleteTemplateModal
