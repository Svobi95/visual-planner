import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../../catalyst/dropdown'
import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { type DigitalEntityFormField, type FormInputType } from '@prisma/client'
import FormFieldsList from '../../digitals/form/FormFieldsList'
import RenderedFormModal from '../../digitals/form/rendered/RenderedFormModal'

interface FormFieldsProps {
  formId: string
  formName: string
  formFields: DigitalEntityFormField[]
  showPreview: boolean
  closePreview: () => void
}

const FormFields: React.FC<FormFieldsProps> = ({
  formId,
  formName,
  formFields,
  showPreview,
  closePreview,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()

  const addFormFieldMutation = api.digital.addFormField.useMutation({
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

  const handleAddFormField = (type: FormInputType) => {
    addFormFieldMutation.mutate({ id: formId, type: type })
  }
  return (
    <>
      <Dropdown>
        <DropdownButton
          color="light"
          aria-label="More options"
          className="w-[117px]"
        >
          Add item
          <ChevronDownIcon />
        </DropdownButton>
        <DropdownMenu anchor="bottom start" className={'z-[1]'}>
          <DropdownItem onClick={() => handleAddFormField('Description')}>
            <span className="ml-2">Description</span>
          </DropdownItem>
          <DropdownItem onClick={() => handleAddFormField('Text')}>
            <span className="ml-2">Text Input</span>
          </DropdownItem>
          <DropdownItem onClick={() => handleAddFormField('Select')}>
            <span className="ml-2">Multiselect</span>
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>

      <FormFieldsList formId={formId} formFields={formFields} />

      {showPreview && (
        <RenderedFormModal
          formFields={formFields}
          formName={formName}
          onClose={() => closePreview()}
        />
      )}
    </>
  )
}

export default FormFields
