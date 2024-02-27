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

interface DeletePlanModalProps {
  planId: string
  planName: string
  onDeleted: () => void
  onCancel: () => void
}

const DeletePlanModal: React.FC<DeletePlanModalProps> = ({
  onDeleted,
  onCancel,
  planId,
  planName,
}) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const deletePlanMutation = api.plan.delete.useMutation({
    onSuccess: () => {
      void apiUtils.plan.invalidate()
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
    deletePlanMutation.mutate({ id: planId })
  }

  return (
    <Alert open onClose={() => onCancel}>
      <AlertTitle>Are you sure you want to delete plan {planName}?</AlertTitle>
      <AlertDescription>
        This actions can&apos;t be reverted and data will be lost.
      </AlertDescription>
      <AlertActions>
        <Button
          plain
          onClick={() => onCancel()}
          loading={deletePlanMutation.isLoading}
        >
          Cancel
        </Button>
        <Button
          color="red"
          onClick={handleConfirmDelete}
          loading={deletePlanMutation.isLoading}
        >
          Delete
        </Button>
      </AlertActions>
    </Alert>
  )
}

export default DeletePlanModal
