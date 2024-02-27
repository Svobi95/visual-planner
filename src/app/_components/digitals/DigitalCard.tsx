import { DocumentIcon, ListBulletIcon } from '@heroicons/react/16/solid'
import MenuCardWrapper from '../canvas/MenuCardWrapper'
import { Text } from '../catalyst/text'
import { Icon } from '../elements/Icon'

interface DigitalsCardProps {
  type: 'file' | 'form'
}
const DigitalsCard: React.FC<DigitalsCardProps> = ({ type }) => {
  const title = type === 'file' ? 'File' : 'Form'
  const icon = type === 'file' ? <DocumentIcon /> : <ListBulletIcon />

  return (
    <MenuCardWrapper dashedBorder size="small">
      <div className="h-full w-full">
        <div className="flex gap-2 font-medium">
          <Icon size="md">{icon}</Icon>
          <Text className="text-sm">{title}</Text>
        </div>
      </div>
    </MenuCardWrapper>
  )
}

export default DigitalsCard
