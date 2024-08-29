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
import { toast } from 'react-toastify'
import { type TransformationTemplate } from '@prisma/client'

interface AddTemplateModalProps {
  onCreated: (newTemplate: TransformationTemplate) => void
  onClose: () => void
}

const formSchema = z.object({
  name: z.string().optional(),
})
type FormValues = z.infer<typeof formSchema>

const AddTemplateModal: React.FC<AddTemplateModalProps> = ({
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

  const createTemplateMutation = api.template.create.useMutation({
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

  const onSubmit: SubmitHandler<FormValues> = async ({ name }) => {
    if (!name) {
      toast('Name is required when creating new template', { type: 'error' })
      return
    }
    createTemplateMutation.mutate({
      name,
    })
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
              Add template
            </Strong>
          </Text>
        </DialogTitle>
        <DialogBody>
          <div className="flex flex-col gap-4">
            <InputControlled
              label="Name"
              name="name"
              placeholder="Enter template name..."
              error={errors.name?.message}
            />
          </div>
        </DialogBody>

        <DialogActions>
          <Button
            plain
            onClick={() => onClose()}
            loading={createTemplateMutation.isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            color="purple"
            loading={createTemplateMutation.isLoading}
          >
            Add
          </Button>
        </DialogActions>
      </Form>
    </Dialog>
  )
}

export default AddTemplateModal
