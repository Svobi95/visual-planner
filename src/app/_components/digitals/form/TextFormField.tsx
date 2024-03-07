import { type DigitalEntityFormField } from '@prisma/client'
import FormFieldsWrapper from './FormFieldsWrapper'
import { Input } from '../../catalyst/input'
import { Text } from '../../catalyst/text'

interface TextFormFieldProps {
  formId: string
  formFieldData: DigitalEntityFormField
}

const TextFormField: React.FC<TextFormFieldProps> = ({
  formId,
  formFieldData,
}) => {
  return (
    <FormFieldsWrapper formId={formId} id={formFieldData.id} title="Text">
      <Input
        name={'inputName'}
        label={<Text className="text-sm">Input title</Text>}
      />
      <Input
        name={'inputPlaceholder'}
        label={<Text className="text-sm">Placeholder text</Text>}
      />
    </FormFieldsWrapper>
  )
}

export default TextFormField
