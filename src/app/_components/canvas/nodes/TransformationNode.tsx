import NodeWrapper from './NodeWrapper'
import { Text } from '../../catalyst/text'
import { ArrowPathRoundedSquareIcon } from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { type TransformationNodeData } from '../../../../types/types'
import { cn } from '~/utils/common-utils'
import { api } from '~/trpc/react'

interface TransformationNodeProps {
  id: string
  data: TransformationNodeData
  selected: boolean
}

const TransformationNode: React.FC<TransformationNodeProps> = ({
  id,
  data,
  selected,
}) => {
  const { data: transformation } = api.transformation.getSingle.useQuery({
    id: id,
  })

  return (
    <NodeWrapper id={id} isSelected={selected}>
      <div
        className={cn(
          'align-center flex h-[44px] gap-2 rounded-t-md bg-background-tertiary-default px-4 py-3',
          selected && 'bg-core-purple-light text-core-purple-dark',
        )}
      >
        <Icon size={'md'}>
          <ArrowPathRoundedSquareIcon />
        </Icon>

        <Text
          className={cn(
            'truncate font-medium',
            selected && '!text-core-purple-dark',
          )}
        >
          {transformation?.name ?? data.name}
        </Text>
      </div>

      <div className="flex flex-col gap-2 px-4 py-3">
        {transformation?.station ? (
          <Text className="text-sm font-medium">
            {transformation.station.name}
          </Text>
        ) : (
          <Text className="text-sm font-medium text-content-secondary dark:text-content-secondary">
            No station
          </Text>
        )}
        {transformation?.transformationDefinitionTasks.length ? (
          <Text className="text-sm font-medium  text-content-secondary dark:text-content-secondary">
            {transformation.transformationDefinitionTasks.length} tasks
          </Text>
        ) : null}
      </div>
    </NodeWrapper>
  )
}

export default TransformationNode
