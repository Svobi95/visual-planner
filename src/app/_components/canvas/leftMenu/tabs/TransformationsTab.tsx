import { Text } from '../../../catalyst/text'
import TransformationsCard from '../menuCards/TransformationCard'

const TransformationsTab: React.FC = ({}) => {
  return (
    <div className="flex flex-col gap-4">
      <Text className="font-medium">Transformations</Text>
      <div>
        <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
          New
        </Text>
        <div className="mt-3">
          <TransformationsCard
            name="New transformation"
            inputsCount={0}
            outputCount={0}
          />
        </div>
      </div>
      <div>
        <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
          Templates
        </Text>
      </div>
    </div>
  )
}

export default TransformationsTab
