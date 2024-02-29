import { ArrowPathRoundedSquareIcon } from '@heroicons/react/16/solid'
import MenuCardWrapper from '../canvas/MenuCardWrapper'
import { Text } from '../catalyst/text'
import { Icon } from '../elements/Icon'

interface TransformationsCardProps {
  name: string
  inputsCount: number
  outputCount: number
}
const TransformationsCard: React.FC<TransformationsCardProps> = ({
  name,
  inputsCount,
  outputCount,
}) => {
  return (
    <MenuCardWrapper dashedBorder size="default">
      <div className="h-full w-full">
        <div className="flex gap-2 font-medium">
          <Icon size="md">
            <ArrowPathRoundedSquareIcon />
          </Icon>
          <Text className="text-sm">{name}</Text>
        </div>

        <Text className="mt-4 text-xs">{`${inputsCount} Inputs / ${outputCount} Outputs`}</Text>
      </div>
    </MenuCardWrapper>
  )
}

export default TransformationsCard
