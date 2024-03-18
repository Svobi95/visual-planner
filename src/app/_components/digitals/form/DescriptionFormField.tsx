import { type DigitalEntityFormField } from '@prisma/client'
import FormFieldsWrapper from './FormFieldsWrapper'
import { Textarea } from '../../catalyst/textarea'
import { api } from '~/trpc/react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

interface DescriptionFormFieldProps {
  formId: string
  formFieldData: DigitalEntityFormField
}

const DescriptionFormField: React.FC<DescriptionFormFieldProps> = ({
  formId,
  formFieldData,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()
  const [descriptionValue, setDescriptionValue] = useState(
    formFieldData.descriptionValue ?? '',
  )
  const updateFieldDescriptionValueMutation =
    api.digital.updateFormFieldDescriptionValue.useMutation({
      onSuccess: async () => {
        void apiUtils.digital.getSingleForm.invalidate({
          id: formId,
        })
        router.refresh()
      },
      onError: (error) => {
        toast(error.message, {
          type: 'error',
        })
      },
    })

  const handleSaveDescriptionValue = async () => {
    void updateFieldDescriptionValueMutation.mutateAsync({
      id: formFieldData.id,
      description: descriptionValue,
    })
  }

  return (
    <FormFieldsWrapper
      formId={formId}
      id={formFieldData.id}
      title="Description"
    >
      <Textarea
        name={'description'}
        value={descriptionValue}
        onChange={(e) => setDescriptionValue(e.target.value)}
        rows={4}
        resizable={false}
        placeholder="Write your text"
        onBlur={handleSaveDescriptionValue}
      />
    </FormFieldsWrapper>
  )
}

export default DescriptionFormField
