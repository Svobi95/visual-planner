import { type DigitalEntityFormField } from '@prisma/client'
import TextFormField from './TextFormField'
import SelectFormField from './SelectFormField'
import DescriptionFormField from './DescriptionFormField'

interface FormFieldsListProps {
  formId: string
  formFields: DigitalEntityFormField[]
}

const FormFieldsList: React.FC<FormFieldsListProps> = ({
  formId,
  formFields,
}) => {
  return (
    <div className="flex flex-col gap-4 overflow-auto pb-4">
      {formFields
        .sort((a, b) => a.order - b.order)
        .map((formField) => {
          if (formField.type === 'Text')
            return (
              <TextFormField
                key={formField.id}
                formId={formId}
                formFieldData={formField}
              />
            )
          if (formField.type === 'Select')
            return (
              <SelectFormField
                key={formField.id}
                formId={formId}
                formFieldData={formField}
              />
            )
          if (formField.type === 'Description')
            return (
              <DescriptionFormField
                key={formField.id}
                formId={formId}
                formFieldData={formField}
              />
            )
        })}
    </div>
  )
}

export default FormFieldsList
