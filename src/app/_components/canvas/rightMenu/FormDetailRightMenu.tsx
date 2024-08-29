import { Text } from '../../catalyst/text'
import { api } from '~/trpc/react'
import { Icon } from '../../elements/Icon'
import { LoadingSpinner } from '../../elements/LoadingSpinner'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { EyeIcon } from '@heroicons/react/16/solid'
import InvisibleInput from '../../elements/InvisibleInput'
import { useState } from 'react'
import FormFields from './FormFields'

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

  const handleSaveNewName = async (newValue: string): Promise<void> => {
    await updateNameMutation.mutateAsync({ id: formId, name: newValue })

    return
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

              <FormFields
                formId={formId}
                formName={formData.name}
                formFields={formData.digitalEntityFormFields}
                showPreview={isPreviewFormOpen}
                closePreview={() => setIsPreviewFormOpen(false)}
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
