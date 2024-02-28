import { TransformationDefinition } from '@prisma/client'
import { Text } from '../catalyst/text'
import { Select } from '../catalyst/select'

interface TransformationDetailRightMenuProps {
  transformation: TransformationDefinition
}

const TransformationDetailRightMenu: React.FC<
  TransformationDetailRightMenuProps
> = ({ transformation }) => {
  return (
    <div className="flex flex-col gap-8 px-4 pt-4">
      <Text className="text-xl">{transformation.name}</Text>
      <Text className="text-xs font-medium text-content-secondary dark:text-content-secondary">
        0 Inputs / 0 Outputs
      </Text>

      <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
        Basic information
      </Text>

      <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
        Tasks
      </Text>
      <Text className="text-sm">Before start</Text>
      <Text className="text-sm">During</Text>
      <Text className="text-sm">After end</Text>
    </div>
  )
}

export default TransformationDetailRightMenu
