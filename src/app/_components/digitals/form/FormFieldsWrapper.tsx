import { type PropsWithChildren } from 'react'
import { Text } from '../../catalyst/text'
import { ArrowsPointingOutIcon, TrashIcon } from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

interface FormFieldsWrapper extends PropsWithChildren {
  formId: string
  id: string
  title: string
}

const FormFieldsWrapper: React.FC<FormFieldsWrapper> = ({
  formId,
  id,
  title,
  children,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()

  const removeFormFieldMutation = api.digital.removeFormField.useMutation({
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

  const handleDelete = () => {
    removeFormFieldMutation.mutate({ id: id })
  }

  return (
    <div className="flex w-full flex-col gap-4 rounded-lg border border-border-primary p-4">
      <div className="flex w-full items-center justify-between gap-4 text-core-purple-dark dark:text-core-purple-default">
        <div className="flex items-center gap-4 ">
          <Icon size="md">
            <ArrowsPointingOutIcon />
          </Icon>
          <Text className="text-core-purple-dark dark:text-core-purple-default">
            {title}
          </Text>
        </div>
        <div className="text-content-secondary" onClick={handleDelete}>
          <Icon size="sm">
            <TrashIcon />
          </Icon>
        </div>
      </div>
      {children}
    </div>
  )
}

export default FormFieldsWrapper
