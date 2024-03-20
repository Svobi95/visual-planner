'use client'

import { type SubmitHandler, useForm } from 'react-hook-form'
import { type DigitalEntityFormField } from '@prisma/client'
import RenderedForm from './RenderedFormFields'
import { Strong, Text } from '../../../catalyst/text'
import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogTitle,
} from '../../../catalyst/dialog'
import Form from '../../../elements/form/Form'
import { Button } from '../../../catalyst/button'

interface RenderedFormModalProps {
  formName: string
  formFields: DigitalEntityFormField[]
  onClose: () => void
}

const RenderedFormModal: React.FC<RenderedFormModalProps> = ({
  formName,
  formFields,
  onClose,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const form = useForm<any>({
    mode: 'onChange',
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit: SubmitHandler<any> = async (data) => {
    console.log(data)
  }

  return (
    <Dialog open onClose={onClose}>
      <Form hideActionButtons methods={form} onSubmit={onSubmit}>
        <DialogTitle>
          <Text>
            <Strong className="text-2xl text-core-purple-dark dark:text-core-purple-default">
              {formName}
            </Strong>
          </Text>
        </DialogTitle>
        <DialogBody>
          <div className="flex flex-col gap-4">
            <RenderedForm formFields={formFields} />
          </div>
        </DialogBody>

        <DialogActions>
          <Button plain onClick={() => onClose()}>
            Cancel
          </Button>
          <Button type="submit" color="purple">
            Submit
          </Button>
        </DialogActions>
      </Form>
    </Dialog>
  )
}

export default RenderedFormModal
