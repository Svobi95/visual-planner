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
import { toast } from 'react-toastify'

interface ProjectModalProps {
  onCreated: (newProject: Project) => void
  onClose: () => void
}

const formSchema = z.object({
  name: z.string(),
  note: z.string().optional(),
})
type FormValues = z.infer<typeof formSchema>

const ProjectModal: React.FC<ProjectModalProps> = ({ onCreated, onClose }) => {
  const apiUtils = api.useUtils()
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      note: '',
    },
    mode: 'onChange',
  })

  const createProjectMutation = api.project.create.useMutation({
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
    createProjectMutation.mutate(values)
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
              New project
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
          <InputControlled
            label="Note (optional)"
            name="note"
            placeholder="Enter note..."
            error={errors.note?.message}
          />
        </DialogBody>
        <DialogActions>
          <Button
            plain
            onClick={() => onClose()}
            disabled={createProjectMutation.isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            color="purple"
            loading={createProjectMutation.isLoading}
          >
            Create
          </Button>
        </DialogActions>
      </Form>
    </Dialog>
  )
}

export default ProjectModal
