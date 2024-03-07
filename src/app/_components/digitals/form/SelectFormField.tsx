import { type DigitalEntityFormField } from '@prisma/client'
import FormFieldsWrapper from './FormFieldsWrapper'
import { Input } from '../../catalyst/input'
import { Text } from '../../catalyst/text'
import { Switch } from '../../catalyst/switch'

interface SelectFormFieldProps {
  formId: string
  formFieldData: DigitalEntityFormField
}

const SelectFormField: React.FC<SelectFormFieldProps> = ({
  formId,
  formFieldData,
}) => {
  return (
    <FormFieldsWrapper formId={formId} id={formFieldData.id} title="Select">
      <Input
        name={'inputName'}
        label={<Text className="text-sm">Title</Text>}
      />

      <div className="flex w-full items-center justify-between">
        <Text className="text-sm">User can select more options</Text>
        <Switch />
      </div>

      <Text className="text-sm">Options</Text>
    </FormFieldsWrapper>
  )
}

export default SelectFormField
