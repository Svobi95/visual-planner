import { type DigitalEntityFormField } from '@prisma/client'
import FormFieldsWrapper from './FormFieldsWrapper'
import { Textarea } from '../../catalyst/textarea'

interface DescriptionFormFieldProps {
  formId: string
  formFieldData: DigitalEntityFormField
}

const DescriptionFormField: React.FC<DescriptionFormFieldProps> = ({
  formId,
  formFieldData,
}) => {
  return (
    <FormFieldsWrapper
      formId={formId}
      id={formFieldData.id}
      title="Description"
    >
      <Textarea
        name={'description'}
        rows={4}
        resizable={false}
        placeholder="Write your text"
      />
    </FormFieldsWrapper>
  )
}

export default DescriptionFormField
