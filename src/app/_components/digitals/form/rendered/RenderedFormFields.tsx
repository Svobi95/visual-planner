import { type DigitalEntityFormField } from '@prisma/client'
import { type JsonValue } from '@prisma/client/runtime/library'
import InputControlled from '~/app/_components/catalyst/input'
import SelectControlled from '~/app/_components/catalyst/select'
import { Text } from '~/app/_components/catalyst/text'

interface RenderedFormProps {
  formFields: DigitalEntityFormField[]
}

const getOptionsFromJSON = (json: JsonValue): string[] => {
  if (!json) return []
  return JSON.parse(json as string) as string[]
}

const RenderedForm: React.FC<RenderedFormProps> = ({ formFields }) => {
  return (
    <>
      {formFields
        .sort((a, b) => a.order - b.order)
        .map((formField) => {
          if (formField.type === 'Description') {
            return (
              <Text
                key={formField.id}
                className="text-content-secondary dark:text-content-secondary"
              >
                {formField.descriptionValue}
              </Text>
            )
          }

          if (formField.type === 'Text') {
            return (
              <InputControlled
                key={formField.id}
                name={formField.name ?? `formField-${formField.id}`}
                label={formField.name}
                placeholder={formField.placeholder ?? undefined}
              />
            )
          }

          if (formField.type === 'Select') {
            return (
              <SelectControlled
                key={formField.id}
                name={formField.name ?? `formField-${formField.id}`}
                label={formField.name}
              >
                {getOptionsFromJSON(formField.options).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </SelectControlled>
            )
          }
        })}
    </>
  )
}

export default RenderedForm
