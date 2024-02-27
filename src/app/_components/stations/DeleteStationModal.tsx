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

interface DeleteStationModalProps {
  stationId: string
  stationName: string
  onDeleted: () => void
  onCancel: () => void
}

const DeleteStationModal: React.FC<DeleteStationModalProps> = ({
  onDeleted,
  onCancel,
  stationId,
  stationName,
}) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const deleteStationMutation = api.station.delete.useMutation({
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
    deleteStationMutation.mutate({ id: stationId })
  }

  return (
    <Alert open onClose={() => onCancel}>
      <AlertTitle>
        Are you sure you want to delete station {stationName}?
      </AlertTitle>
      <AlertDescription>
        This actions can&apos;t be reverted and data will be lost.
      </AlertDescription>
      <AlertActions>
        <Button
          plain
          onClick={() => onCancel()}
          loading={deleteStationMutation.isLoading}
        >
          Cancel
        </Button>
        <Button
          color="red"
          onClick={handleConfirmDelete}
          loading={deleteStationMutation.isLoading}
        >
          Delete
        </Button>
      </AlertActions>
    </Alert>
  )
}

export default DeleteStationModal
