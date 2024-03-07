import { Text } from '../../catalyst/text'
import { api } from '~/trpc/react'
import { useState } from 'react'
import { Icon } from '../../elements/Icon'
import { LoadingSpinner } from '../../elements/LoadingSpinner'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { Input } from '../../catalyst/input'
import { Textarea } from '../../catalyst/textarea'

interface FileDetailRightMenuProps {
  fileId: string
}

const FileDetailRightMenu: React.FC<FileDetailRightMenuProps> = ({
  fileId,
}) => {
  const [isEditingName, setIsEditingname] = useState(false)
  const [updatedName, setUpdatedName] = useState('')
  const [updatedDescription, setUpdatedDesctiption] = useState<
    string | undefined
  >()
  const [updatedFileTypes, setUpdatedFileTypes] = useState<string | undefined>()
  const router = useRouter()
  const apiUtils = api.useUtils()

  const { data: fileData, isLoading } = api.digital.getSingleFile.useQuery({
    id: fileId,
  })

  console.log(fileData)
  const updateNameMutation = api.digital.updateName.useMutation({
    onSuccess: async () => {
      void apiUtils.digital.getSingleFile.invalidate({
        id: fileId,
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

  const handleSaveNewName = () => {
    updateNameMutation.mutate({ id: fileId, name: updatedName })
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
                    setUpdatedName(fileData.name)
                    setIsEditingname(true)
                  }}
                >
                  {fileData.name}
                </Text>
              )}

              <Textarea
                value={updatedDescription ?? fileData.fileDescription ?? ''}
                onChange={(event) => setUpdatedDesctiption(event.target.value)}
                name={'description'}
                rows={4}
                resizable={false}
                placeholder="Write your text"
                label={<Text className="text-sm">File description</Text>}
                onBlur={handleSaveNewDescription}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleSaveNewDescription()
                  }
                }}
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
