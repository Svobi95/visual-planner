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
import { type PlanDefinition } from '@prisma/client'
import { Radio, RadioField, RadioGroup } from '../catalyst/radio'
import SelectControlled from '../catalyst/select'
import { Label } from '../catalyst/fieldset'
import { toast } from 'react-toastify'
import { useState } from 'react'

interface AddPlanModalProps {
  projectId: string
  onCreated: (newPlan: PlanDefinition) => void
  onClose: () => void
}

const formSchema = z.object({
  name: z.string().optional(),
  planId: z.string().optional(),
})
type FormValues = z.infer<typeof formSchema>

type CreationMode = 'createNew' | 'selectExisting'

const AddPlanModal: React.FC<AddPlanModalProps> = ({
  projectId,
  onCreated,
  onClose,
}) => {
  const [creationMode, setCreationMode] = useState<CreationMode>('createNew')
  const apiUtils = api.useUtils()
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      planId: '',
    },
    mode: 'onChange',
  })

  const plansQuery = api.plan.getAllInProject.useQuery({ projectId })

  const createPlanMutation = api.plan.create.useMutation({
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

  const createPlanFromExistingMutation =
    api.plan.createFromExisting.useMutation({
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

  const submitNewPlan = (name: string | undefined, projectId: string) => {
    if (!name) {
      toast('Name is required when creating new plan', { type: 'error' })
      return
    }
    createPlanMutation.mutate({ name, projectId })
  }

  const submitPlanFromExisting = (
    planId: string | undefined,
    projectId: string,
  ) => {
    if (!planId || planId === '') {
      toast('You must select a plan which will be duplicated', {
        type: 'error',
      })
      return
    }

    createPlanFromExistingMutation.mutate({ planId, projectId })
  }

  const onSubmit: SubmitHandler<FormValues> = async ({ name, planId }) => {
    if (creationMode === 'createNew') {
      submitNewPlan(name, projectId)
    } else {
      submitPlanFromExisting(planId, projectId)
    }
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
              Add plan
            </Strong>
          </Text>
        </DialogTitle>
        <DialogBody>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <RadioGroup
                value={creationMode}
                onChange={(value) => setCreationMode(value as CreationMode)}
              >
                <RadioField>
                  <Radio value="createNew" />
                  <Label className="!font-semibold">Create new</Label>
                </RadioField>
              </RadioGroup>
              <InputControlled
                label="Name"
                name="name"
                placeholder="Enter plan name..."
                error={errors.name?.message}
                disabled={creationMode !== 'createNew'}
                required={creationMode === 'createNew'}
              />
            </div>
            <RadioGroup
              value={creationMode}
              onChange={(value) => setCreationMode(value as CreationMode)}
            >
              <RadioField>
                <Radio value="selectExisting" title="Select from existing" />
                <Label className="!font-semibold">Select from existing</Label>
              </RadioField>

              <SelectControlled
                name="planId"
                error={errors.planId?.message}
                disabled={creationMode !== 'selectExisting'}
              >
                <option value="">Select...</option>
                {plansQuery.data?.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name}
                  </option>
                ))}
              </SelectControlled>
            </RadioGroup>
          </div>
        </DialogBody>

        <DialogActions>
          <Button
            plain
            onClick={() => onClose()}
            loading={createPlanMutation.isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            color="purple"
            loading={createPlanMutation.isLoading}
          >
            Add
          </Button>
        </DialogActions>
      </Form>
    </Dialog>
  )
}

export default AddPlanModal
