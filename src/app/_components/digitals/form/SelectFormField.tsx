import { type DigitalEntityFormField } from '@prisma/client'
import FormFieldsWrapper from './FormFieldsWrapper'
import { Input } from '../../catalyst/input'
import { Text } from '../../catalyst/text'
import { Switch } from '../../catalyst/switch'
import { useState } from 'react'
import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { Button } from '../../catalyst/button'
import { Icon } from '../../elements/Icon'
import { PlusIcon } from '@heroicons/react/16/solid'
import { type JsonValue } from '@prisma/client/runtime/library'
import SelectFormFieldOption from './SelectFormFieldOption'

interface SelectFormFieldProps {
  formId: string
  formFieldData: DigitalEntityFormField
}

const getOptionsFromJSON = (json: JsonValue): string[] => {
  if (!json) return []
  return JSON.parse(json as string) as string[]
}

const SelectFormField: React.FC<SelectFormFieldProps> = ({
  formId,
  formFieldData,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()
  const [name, setName] = useState(formFieldData.name ?? '')
  const options: string[] = getOptionsFromJSON(formFieldData.options)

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

  const updateFieldIsMultiselectMutation =
    api.digital.updateFormFieldIsMultiselect.useMutation({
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

  const updateFieldSelectOptionsMutation =
    api.digital.updateFormFieldSelectOptions.useMutation({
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

  const handleSaveIsMultiselect = async (isMultiselect: boolean) => {
    if (isMultiselect !== formFieldData.isMultipleSelect) {
      void updateFieldIsMultiselectMutation.mutateAsync({
        id: formFieldData.id,
        isMultiselect: isMultiselect,
      })
    }
  }

  const handleAddOption = async () => {
    void updateFieldSelectOptionsMutation.mutateAsync({
      id: formFieldData.id,
      options: JSON.stringify([...options, '']),
    })
  }

  const handleUpdateOption = async (newValue: string, index: number) => {
    const newOptions = [...options]
    newOptions[index] = newValue

    void updateFieldSelectOptionsMutation.mutateAsync({
      id: formFieldData.id,
      options: JSON.stringify(newOptions),
    })
  }

  const handleDeleteOption = async (index: number) => {
    const newOptions = [...options]
    newOptions.splice(index, 1)

    void updateFieldSelectOptionsMutation.mutateAsync({
      id: formFieldData.id,
      options: JSON.stringify(newOptions),
    })
  }

  return (
    <FormFieldsWrapper formId={formId} id={formFieldData.id} title="Select">
      <Input
        name={'inputName'}
        label={<Text className="text-sm">Title</Text>}
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={handleSaveName}
      />

      <div className="flex w-full items-center justify-between">
        <Text className="text-sm">User can select more options</Text>
        <Switch
          checked={formFieldData.isMultipleSelect}
          onChange={handleSaveIsMultiselect}
        />
      </div>

      <Text className="text-sm">Options</Text>

      {options.map((option, index) => (
        <SelectFormFieldOption
          key={option + index}
          value={option}
          updateValue={(newValue) => handleUpdateOption(newValue, index)}
          deleteOption={() => handleDeleteOption(index)}
        />
      ))}

      <Button outline className="size-6" onClick={handleAddOption}>
        <Icon size="md">
          <PlusIcon />
        </Icon>
      </Button>
    </FormFieldsWrapper>
  )
}

export default SelectFormField
