import { type DragEvent, useState, type PropsWithChildren } from 'react'
import { Text } from '../../catalyst/text'
import { ArrowsPointingOutIcon, TrashIcon } from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { cn } from '~/utils/common-utils'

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
  const [isDraggable, setIsDraggable] = useState(false)
  const [isDraggigOverBelow, setIsDraggingOverBelow] = useState(false)
  const [isDraggigOverAbove, setIsDraggingOverAbove] = useState(false)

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

  const moveFormFieldBelowMutation = api.digital.moveFormFieldBelow.useMutation(
    {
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
    },
  )

  const moveFormFieldAboveMutation = api.digital.moveFormFieldAbove.useMutation(
    {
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
    },
  )

  const handleDelete = () => {
    removeFormFieldMutation.mutate({ id: id, formId: formId })
  }

  const onDragStart = (event: DragEvent) => {
    event.dataTransfer.setData('fieldId', id)
  }

  const onDropAbove = async (event: DragEvent) => {
    setIsDraggingOverAbove(false)

    const movedFieldId = event.dataTransfer.getData('fieldId')

    if (id !== movedFieldId) {
      void moveFormFieldAboveMutation.mutateAsync({
        formId: formId,
        moveAboveFieldId: id,
        movedFieldId: movedFieldId,
      })
    }
  }

  const onDropBelow = async (event: DragEvent) => {
    const movedFieldId = event.dataTransfer.getData('fieldId')

    if (id !== movedFieldId) {
      void moveFormFieldBelowMutation.mutateAsync({
        formId: formId,
        moveBelowFieldId: id,
        movedFieldId: movedFieldId,
      })
      setIsDraggingOverBelow(false)
    }
  }

  return (
    <div
      className="relative flex w-full flex-col gap-4 rounded-lg border border-border-primary p-4"
      onDragStart={onDragStart}
      draggable={isDraggable}
    >
      <div
        className={cn(
          'absolute left-0 top-0 z-0 h-1/2 w-full',
          isDraggigOverAbove && 'z-10 bg-background-secondary-default/50',
        )}
        onDrop={onDropAbove}
        onDragOver={(event) => {
          setIsDraggingOverAbove(true)
          event.stopPropagation()
          event.preventDefault()
        }}
        onDragLeave={() => {
          setIsDraggingOverAbove(false)
        }}
      ></div>
      <div
        className={cn(
          'absolute bottom-0 left-0 z-0 h-1/2 w-full',
          isDraggigOverBelow && 'z-10 bg-background-secondary-default/50',
        )}
        onDrop={onDropBelow}
        onDragOver={(event) => {
          setIsDraggingOverBelow(true)
          event.stopPropagation()
          event.preventDefault()
        }}
        onDragLeave={() => {
          setIsDraggingOverBelow(false)
        }}
      ></div>
      <div className="z-[1] flex w-full items-center justify-between gap-4 text-core-purple-dark dark:text-core-purple-default">
        <div className="flex items-center gap-4 ">
          <div
            onMouseEnter={() => setIsDraggable(true)}
            onMouseLeave={() => setIsDraggable(false)}
          >
            <Icon size="md">
              <ArrowsPointingOutIcon className="cursor-move" />
            </Icon>
          </div>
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
      <div className="z-[1] flex w-full flex-col gap-4">{children}</div>
    </div>
  )
}

export default FormFieldsWrapper
