import { Text } from '../../catalyst/text'
import { Select } from '../../catalyst/select'
import { api } from '~/trpc/react'
import { type ChangeEvent } from 'react'
import { Icon } from '../../elements/Icon'
import { LoadingSpinner } from '../../elements/LoadingSpinner'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import InvisibleInput from '../../elements/InvisibleInput'

interface TransformationDetailRightMenuProps {
  transformationId: string
}

const TransformationDetailRightMenu: React.FC<
  TransformationDetailRightMenuProps
> = ({ transformationId }) => {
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

  return (
    <div className="flex flex-col gap-8 px-4 pt-4">
      {isLoading ? (
        <Icon size="md">
          <LoadingSpinner />
        </Icon>
      ) : (
        <>
          {transformation ? (
            <>
              <InvisibleInput
                value={transformation.name}
                onSaveValue={handleSaveNewName}
                isLoading={updateNameMutation.isLoading}
              />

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

              <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
                Tasks
              </Text>
              <Text className="text-sm">Before start</Text>
              <Text className="text-sm">During</Text>
              <Text className="text-sm">After end</Text>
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
