import { Text } from '../../catalyst/text'
import { api } from '~/trpc/react'
import { useState } from 'react'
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
import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { type FormInputType } from '@prisma/client'
import FormFieldsList from '../../digitals/form/FormFieldsList'

interface FormDetailRightMenuProps {
  formId: string
}

const FormDetailRightMenu: React.FC<FormDetailRightMenuProps> = ({
  formId,
}) => {
  const [isEditingName, setIsEditingname] = useState(false)
  const [updatedName, setUpdatedName] = useState('')
  const router = useRouter()
  const apiUtils = api.useUtils()

  const { data: formData, isLoading } = api.digital.getSingleForm.useQuery({
    id: formId,
  })

  console.log(formData)
  const updateNameMutation = api.digital.updateName.useMutation({
    onSuccess: async () => {
      void apiUtils.digital.getSingleForm.invalidate({
        id: formId,
      })
      router.refresh()
      setIsEditingname(false)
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
      setIsEditingname(false)
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const handleSaveNewName = () => {
    updateNameMutation.mutate({ id: formId, name: updatedName })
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
              {isEditingName ? (
                <>
                  <input
                    name="name"
                    className="!sm:text-2xl !border-0 bg-transparent p-0 text-xl text-content-primary !outline-none !ring-0 dark:text-content-primary"
                    value={updatedName}
                    onChange={(event) => setUpdatedName(event.target.value)}
                    onBlur={handleSaveNewName}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        handleSaveNewName()
                      }
                    }}
                    disabled={updateNameMutation.isLoading}
                    autoFocus
                    onFocus={(e) => {
                      e.target.select()
                    }}
                  />
                  {updateNameMutation.isLoading && (
                    <Icon size="md">
                      <LoadingSpinner />
                    </Icon>
                  )}
                </>
              ) : (
                <Text
                  className="text-xl"
                  onClick={() => {
                    setUpdatedName(formData.name)
                    setIsEditingname(true)
                  }}
                >
                  {formData.name}
                </Text>
              )}

              <Dropdown>
                <DropdownButton
                  color="light"
                  aria-label="More options"
                  className="w-[117px]"
                >
                  Add item
                  <ChevronDownIcon />
                </DropdownButton>
                <DropdownMenu anchor="bottom start">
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
