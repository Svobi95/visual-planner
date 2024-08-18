'use-client'

import { api } from '../../../../../trpc/react'
import { Text } from '../../../catalyst/text'
import TransformationsCard from '../menuCards/TransformationCard'

const TransformationsTab: React.FC = ({}) => {
  const templates = api.template.getAllTransformationTemplates.useQuery()

  return (
    <div className="flex flex-col gap-4">
      <Text className="font-medium">Transformation templates</Text>
      <div className="mt-3 flex flex-col gap-4">
        {templates.data?.data.map((template) => {
          return (
            <TransformationsCard
              key={template.id}
              id={template.id}
              name={template.name}
              inputsCount={0}
              outputCount={0}
            />
          )
        })}
      </div>
    </div>
  )
}

export default TransformationsTab
