import { DocumentIcon, ListBulletIcon } from '@heroicons/react/16/solid'
import MenuCardWrapper from '../MenuCardWrapper'
import { Text } from '../../../catalyst/text'
import { Icon } from '../../../elements/Icon'
import { type DragEvent } from 'react'

interface DigitalsCardProps {
  type: 'file' | 'form'
}
const DigitalsCard: React.FC<DigitalsCardProps> = ({ type }) => {
  const title = type === 'file' ? 'File' : 'Form'
  const icon = type === 'file' ? <DocumentIcon /> : <ListBulletIcon />

  const onDragStart = (event: DragEvent) => {
    const name = type === 'file' ? 'New file' : 'New form'
    event.dataTransfer.setData('nodeType', type)
    event.dataTransfer.setData('name', name)
  }

  return (
    <MenuCardWrapper dashedBorder size="small">
      <div
        className="h-full w-full"
        onDragStart={(event) => onDragStart(event)}
        draggable
      >
        <div className="flex gap-2 font-medium">
          <Icon size="md">{icon}</Icon>
          <Text className="text-sm">{title}</Text>
        </div>
      </div>
    </MenuCardWrapper>
  )
}

export default DigitalsCard
