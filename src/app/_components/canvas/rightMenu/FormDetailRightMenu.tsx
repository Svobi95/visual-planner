import { Text } from '../../catalyst/text'
import { api } from '~/trpc/react'
import { Icon } from '../../elements/Icon'
import { LoadingSpinner } from '../../elements/LoadingSpinner'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../../catalyst/dropdown'
import { ChevronDownIcon, EyeIcon } from '@heroicons/react/16/solid'
import { type FormInputType } from '@prisma/client'
import FormFieldsList from '../../digitals/form/FormFieldsList'
import InvisibleInput from '../../elements/InvisibleInput'
import RenderedFormModal from '../../digitals/form/rendered/RenderedFormModal'
import { useState } from 'react'

interface FormDetailRightMenuProps {
  formId: string
}

const FormDetailRightMenu: React.FC<FormDetailRightMenuProps> = ({
  formId,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()
  const [isPreviewFormOpen, setIsPreviewFormOpen] = useState(false)

  const { data: formData, isLoading } = api.digital.getSingleForm.useQuery({
    id: formId,
  })

  const updateNameMutation = api.digital.updateName.useMutation({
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

  const handleSaveNewName = async (newValue: string): Promise<void> => {
    await updateNameMutation.mutateAsync({ id: formId, name: newValue })

    return
  }

  const handleAddFormField = (type: FormInputType) => {
    addFormFieldMutation.mutate({ id: formId, type: type })
  }

  return (
    <div className="flex flex-col gap-8 px-4 pt-4">
      {isLoading ? (
        <Icon size="md">
          <LoadingSpinner />
        </Icon>
      ) : (
        <>
          {formData ? (
            <>
              <div className="flex justify-between">
                <InvisibleInput
                  value={formData.name}
                  onSaveValue={handleSaveNewName}
                  isLoading={updateNameMutation.isLoading}
                />

                <div onClick={() => setIsPreviewFormOpen(true)}>
                  <Icon size="md">
                    <EyeIcon className="text-core-purple-default" />
                  </Icon>
                </div>
              </div>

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
                  <DropdownItem
                    onClick={() => handleAddFormField('Description')}
                  >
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

              <FormFieldsList
                formId={formId}
                formFields={formData.digitalEntityFormFields}
              />

              {isPreviewFormOpen && (
                <RenderedFormModal
                  formFields={formData.digitalEntityFormFields}
                  formName={formData.name}
                  onClose={() => setIsPreviewFormOpen(false)}
                />
              )}
            </>
          ) : (
            <Text>Not found</Text>
          )}
        </>
      )}
    </div>
  )
}

export default FormDetailRightMenu
