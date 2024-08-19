import { ArrowPathRoundedSquareIcon } from '@heroicons/react/16/solid'
import MenuCardWrapper from '../MenuCardWrapper'
import { Text } from '../../../catalyst/text'
import { Icon } from '../../../elements/Icon'
import { type DragEvent } from 'react'

interface TransformationsCardProps {
  id?: string
  name: string
  inputsCount: number
  outputCount: number
}
const TransformationsCard: React.FC<TransformationsCardProps> = ({
  id,
  name,
  inputsCount,
  outputCount,
}) => {
  const onDragStart = (event: DragEvent) => {
    if (id) {
      event.dataTransfer.setData('nodeType', 'transformation')
      event.dataTransfer.setData('name', name)
      event.dataTransfer.setData('transformationTemplateId', id)
    } else {
      event.dataTransfer.setData('nodeType', 'transformation')
      event.dataTransfer.setData('name', 'New transformation')
    }
  }

  return (
    <MenuCardWrapper dashedBorder size="default">
      <div
        className="h-full w-full"
        onDragStart={(event) => onDragStart(event)}
        draggable
      >
        <div className="flex gap-2 font-medium">
          <Icon size="md">
            <ArrowPathRoundedSquareIcon />
          </Icon>
          <Text className="truncate text-sm">{name}</Text>
        </div>

        <Text className="mt-4 text-xs">{`${inputsCount} Inputs / ${outputCount} Outputs`}</Text>
      </div>
    </MenuCardWrapper>
  )
}

export default TransformationsCard
