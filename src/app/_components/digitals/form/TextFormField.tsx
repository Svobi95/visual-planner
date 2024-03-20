import { type DigitalEntityFormField } from '@prisma/client'
import FormFieldsWrapper from './FormFieldsWrapper'
import { Input } from '../../catalyst/input'
import { Text } from '../../catalyst/text'
import { useRouter } from 'next/navigation'
import { api } from '~/trpc/react'
import { useState } from 'react'
import { toast } from 'react-toastify'

interface TextFormFieldProps {
  formId: string
  formFieldData: DigitalEntityFormField
}

const TextFormField: React.FC<TextFormFieldProps> = ({
  formId,
  formFieldData,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()
  const [name, setName] = useState(formFieldData.name ?? '')
  const [placeholder, setPlaceholder] = useState(
    formFieldData.placeholder ?? '',
  )

  const updateFieldNameMutation = api.digital.updateFormFieldName.useMutation({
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

  const updateFieldPlaceholderMutation =
    api.digital.updateFormFieldPlaceholder.useMutation({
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

  const handleSaveName = async () => {
    if (name !== formFieldData.name) {
      void updateFieldNameMutation.mutateAsync({
        id: formFieldData.id,
        name: name,
      })
    }
  }

  const handleSavePlaceholder = async () => {
    if (placeholder !== formFieldData.placeholder) {
      void updateFieldPlaceholderMutation.mutateAsync({
        id: formFieldData.id,
        placeholder: placeholder,
      })
    }
  }

  return (
    <FormFieldsWrapper formId={formId} id={formFieldData.id} title="Text">
      <Input
        name={'inputName'}
        label={<Text className="text-sm">Input title</Text>}
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={handleSaveName}
      />
      <Input
        name={'inputPlaceholder'}
        label={<Text className="text-sm">Placeholder text</Text>}
        value={placeholder}
        onChange={(e) => setPlaceholder(e.target.value)}
        onBlur={handleSavePlaceholder}
      />
    </FormFieldsWrapper>
  )
}

export default TextFormField
