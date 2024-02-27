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

interface DeleteProjectModalProps {
  projectId: string
  projectName: string
  onDeleted: () => void
  onCancel: () => void
}

const DeleteProjectModal: React.FC<DeleteProjectModalProps> = ({
  onDeleted,
  onCancel,
  projectId,
  projectName,
}) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const deleteProjectMutation = api.project.delete.useMutation({
    onSuccess: () => {
      void apiUtils.project.invalidate()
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
    deleteProjectMutation.mutate({ id: projectId })
  }

  return (
    <Alert open onClose={() => onCancel}>
      <AlertTitle>
        Are you sure you want to delete project {projectName}?
      </AlertTitle>
      <AlertDescription>
        This actions can&apos;t be reverted and data will be lost.
      </AlertDescription>
      <AlertActions>
        <Button
          plain
          onClick={() => onCancel()}
          loading={deleteProjectMutation.isLoading}
        >
          Cancel
        </Button>
        <Button
          color="red"
          onClick={handleConfirmDelete}
          loading={deleteProjectMutation.isLoading}
        >
          Delete
        </Button>
      </AlertActions>
    </Alert>
  )
}

export default DeleteProjectModal
