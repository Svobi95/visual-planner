import { Text } from '../../catalyst/text'
import { api } from '~/trpc/react'
import { useState } from 'react'
import { Icon } from '../../elements/Icon'
import { LoadingSpinner } from '../../elements/LoadingSpinner'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { Input } from '../../catalyst/input'
import { Textarea } from '../../catalyst/textarea'
import InvisibleInput from '../../elements/InvisibleInput'

interface FileDetailRightMenuProps {
  fileId: string
}

const FileDetailRightMenu: React.FC<FileDetailRightMenuProps> = ({
  fileId,
}) => {
  const [updatedDescription, setUpdatedDesctiption] = useState<
    string | undefined
  >()
  const [updatedFileTypes, setUpdatedFileTypes] = useState<string | undefined>()
  const router = useRouter()
  const apiUtils = api.useUtils()

  const { data: fileData, isLoading } = api.digital.getSingleFile.useQuery({
    id: fileId,
  })

  const updateNameMutation = api.digital.updateName.useMutation({
    onSuccess: async () => {
      void apiUtils.digital.getSingleFile.invalidate({
        id: fileId,
      })
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const updateDescriptionMutation =
    api.digital.updateFileDescription.useMutation({
      onSuccess: async () => {
        void apiUtils.digital.getSingleFile.invalidate({
          id: fileId,
        })
        router.refresh()
      },
      onError: (error) => {
        toast(error.message, {
          type: 'error',
        })
      },
    })

  const updateFileTypesMutation = api.digital.updateFileTypes.useMutation({
    onSuccess: async () => {
      void apiUtils.digital.getSingleFile.invalidate({
        id: fileId,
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
    await updateNameMutation.mutateAsync({ id: fileId, name: newValue })

    return
  }

  const handleSaveNewDescription = () => {
    if (updatedDescription) {
      updateDescriptionMutation.mutate({
        id: fileId,
        description: updatedDescription,
      })
    }
  }

  const handleSaveNewFileTypes = () => {
    if (updatedFileTypes) {
      updateFileTypesMutation.mutate({
        id: fileId,
        fileTypes: updatedFileTypes,
      })
    }
  }

  return (
    <div className="flex flex-col gap-8 px-4 pt-4">
      {isLoading ? (
        <Icon size="md">
          <LoadingSpinner />
        </Icon>
      ) : (
        <>
          {fileData ? (
            <>
              <InvisibleInput
                value={fileData.name}
                onSaveValue={handleSaveNewName}
                isLoading={updateNameMutation.isLoading}
              />

              <Textarea
                value={updatedDescription ?? fileData.fileDescription ?? ''}
                onChange={(event) => setUpdatedDesctiption(event.target.value)}
                name={'description'}
                rows={4}
                resizable={false}
                placeholder="Write your text"
                label={<Text className="text-sm">File description</Text>}
                onBlur={handleSaveNewDescription}
              />

              <Input
                value={updatedFileTypes ?? fileData.fileTypes ?? ''}
                onChange={(event) => setUpdatedFileTypes(event.target.value)}
                name={'fileTypes'}
                placeholder="Jpg, png, pdf, ..."
                label={<Text className="text-sm">Define formats</Text>}
                onBlur={handleSaveNewFileTypes}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleSaveNewFileTypes()
                  }
                }}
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

export default FileDetailRightMenu
