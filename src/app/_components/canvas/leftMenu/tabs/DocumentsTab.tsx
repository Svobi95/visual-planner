import { Text } from '../../../catalyst/text'
import DigitalCard from '../menuCards/DigitalCard'

const DocumentsTab: React.FC = ({}) => {
  return (
    <div className="flex flex-col gap-4">
      <Text className="font-medium">Digitals</Text>
      <div className="mt-3 flex flex-col gap-4">
        <DigitalCard type="file" />
        <DigitalCard type="form" />
      </div>
    </div>
  )
}

export default DocumentsTab
