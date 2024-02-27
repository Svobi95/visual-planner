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
import { type Project } from '@prisma/client'
import TextAreaControlled from '../catalyst/textarea'
import { toast } from 'react-toastify'

interface EditProjectModalProps {
  data: Project
  onUpdated: (newProject: Project) => void
  onClose: () => void
}

const formSchema = z.object({
  name: z.string(),
  description: z.string(),
})
type FormValues = z.infer<typeof formSchema>

const EditProjectModal: React.FC<EditProjectModalProps> = ({
  data,
  onUpdated,
  onClose,
}) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: data,
    mode: 'onChange',
  })

  const updateProjectMutation = api.project.update.useMutation({
    onSuccess: (data) => {
      void apiUtils.project.invalidate()
      router.refresh()
      onUpdated(data)
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    updateProjectMutation.mutate({ ...values, id: data.id })
  }

  const {
    formState: { errors },
  } = form

  return (
    <Dialog open onClose={onClose}>
      <Form hideActionButtons methods={form} onSubmit={onSubmit}>
        <DialogTitle>
          <Text>
            <Strong className="text-2xl font-semibold text-core-purple-dark dark:text-core-purple-default">
              Edit project
            </Strong>
          </Text>
        </DialogTitle>
        <DialogBody className="flex flex-col gap-4">
          <InputControlled
            label="Name"
            name="name"
            placeholder="Enter project name..."
            error={errors.name?.message}
            required
          />
          <TextAreaControlled
            label="Description"
            name="description"
            placeholder="Enter description..."
            error={errors.description?.message}
          />
        </DialogBody>
        <DialogActions>
          <Button
            plain
            onClick={() => onClose()}
            loading={updateProjectMutation.isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            color="purple"
            loading={updateProjectMutation.isLoading}
          >
            Save
          </Button>
        </DialogActions>
      </Form>
    </Dialog>
  )
}

export default EditProjectModal
