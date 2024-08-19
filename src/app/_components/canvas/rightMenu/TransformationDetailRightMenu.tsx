import { Text } from '../../catalyst/text'
import { Select } from '../../catalyst/select'
import { api } from '~/trpc/react'
import { type ChangeEvent } from 'react'
import { Icon } from '../../elements/Icon'
import { LoadingSpinner } from '../../elements/LoadingSpinner'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import InvisibleInput from '../../elements/InvisibleInput'
import TaskList from '../../tasks/TaskList'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../../catalyst/dropdown'
import { EllipsisHorizontalIcon } from '@heroicons/react/16/solid'

interface TransformationDetailRightMenuProps {
  transformationId: string
  allowCreatingTemplate: boolean
}

const TransformationDetailRightMenu: React.FC<
  TransformationDetailRightMenuProps
> = ({ transformationId, allowCreatingTemplate }) => {
  const router = useRouter()
  const apiUtils = api.useUtils()

  const { data: transformation, isLoading } =
    api.transformation.getSingle.useQuery({
      id: transformationId,
    })

  const { data: stations } = api.station.getAll.useQuery()

  const updateNameMutation = api.transformation.updateName.useMutation({
    onSuccess: async () => {
      void apiUtils.transformation.getSingle.invalidate({
        id: transformationId,
      })
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const updateStationMutation = api.transformation.updateStation.useMutation({
    onSuccess: async () => {
      void apiUtils.transformation.getSingle.invalidate({
        id: transformationId,
      })
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const createFromExistingMutation =
    api.template.createFromExisting.useMutation({
      onSuccess: async () => {
        void apiUtils.template.getAllTransformationTemplates.invalidate()
        router.refresh()

        toast(
          `Template successfully saved as '${transformation?.name} - Template'`,
          {
            type: 'success',
          },
        )
      },
      onError: (error) => {
        toast(error.message, {
          type: 'error',
        })
      },
    })

  const handleSaveNewName = async (newValue: string): Promise<void> => {
    await updateNameMutation.mutateAsync({
      id: transformationId,
      name: newValue,
    })

    return
  }

  const handleStationChanged = (event: ChangeEvent<HTMLSelectElement>) => {
    const newValue = event.target.value
    updateStationMutation.mutate({
      id: transformationId,
      stationId: newValue === '' ? null : newValue,
    })
  }

  const handleCreateTemplate = async () => {
    await createFromExistingMutation.mutateAsync({
      transformationId,
    })
  }

  return (
    <div className="flex flex-col gap-8 px-4 py-4">
      {isLoading ? (
        <Icon size="md">
          <LoadingSpinner />
        </Icon>
      ) : (
        <>
          {transformation ? (
            <>
              <div className="flex justify-between">
                <InvisibleInput
                  value={transformation.name}
                  onSaveValue={handleSaveNewName}
                  isLoading={updateNameMutation.isLoading}
                />

                {allowCreatingTemplate ? (
                  <div className="-mx-3 -my-1.5 sm:-mx-2.5">
                    <Dropdown>
                      <DropdownButton
                        plain
                        color="light"
                        aria-label="Create template"
                      >
                        <EllipsisHorizontalIcon />
                      </DropdownButton>

                      <DropdownMenu anchor="bottom start" className={'z-[1]'}>
                        <DropdownItem onClick={() => handleCreateTemplate()}>
                          <span className="ml-2">Save template</span>
                        </DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </div>
                ) : null}
              </div>

              <Text className="text-xs font-medium text-content-secondary dark:text-content-secondary">
                {transformation.transformationDefinitionInputs.length ?? 0}{' '}
                Inputs /{' '}
                {transformation.transformationDefinitionOutputs.length ?? 0}{' '}
                Outputs
              </Text>

              <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
                Basic information
              </Text>

              <Select
                name={'station'}
                label={<Text className="text-sm">Station</Text>}
                value={transformation.stationId ?? ''}
                onChange={handleStationChanged}
                disabled={updateStationMutation.isLoading}
              >
                <option className="hover:bg-core-purple-default" value="">
                  Select&hellip;
                </option>
                {stations
                  ? stations.data.map((station) => (
                      <option key={station.id} value={station.id}>
                        {station.name}
                      </option>
                    ))
                  : 'Not found'}
              </Select>
              <TaskList
                transformationId={transformationId}
                tasks={transformation.transformationDefinitionTasks}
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

export default TransformationDetailRightMenu
