'use client'

import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogTitle,
} from '../catalyst/dialog'
import { Button } from '../catalyst/button'
import Form from '../elements/form/Form'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { api } from '~/trpc/react'
import InputControlled from '../catalyst/input'
import { Strong, Text } from '../catalyst/text'
import { useRouter } from 'next/navigation'
import { type Station } from '@prisma/client'
import { toast } from 'react-toastify'

interface AddStationModalProps {
  onCreated: (newStation: Station) => void
  onClose: () => void
}

const formSchema = z.object({
  name: z.string(),
})
type FormValues = z.infer<typeof formSchema>

const AddStationModal: React.FC<AddStationModalProps> = ({
  onCreated,
  onClose,
}) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
    },
    mode: 'onChange',
  })

  const createStationMutation = api.station.create.useMutation({
    onSuccess: (data) => {
      void apiUtils.project.invalidate()
      router.refresh()
      onCreated(data)
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    createStationMutation.mutate(values)
  }

  const {
    formState: { errors },
  } = form

  return (
    <Dialog open onClose={onClose}>
      <Form hideActionButtons methods={form} onSubmit={onSubmit}>
        <DialogTitle>
          <Text>
            <Strong className="text-2xl text-core-purple-dark dark:text-core-purple-default">
              New station
            </Strong>
          </Text>
        </DialogTitle>
        <DialogBody className="flex flex-col gap-4">
          <InputControlled
            label="Name"
            name="name"
            placeholder="Enter station name..."
            error={errors.name?.message}
          />
        </DialogBody>
        <DialogActions>
          <Button
            plain
            onClick={() => onClose()}
            loading={createStationMutation.isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            color="purple"
            loading={createStationMutation.isLoading}
          >
            Create
          </Button>
        </DialogActions>
      </Form>
    </Dialog>
  )
}

export default AddStationModal
