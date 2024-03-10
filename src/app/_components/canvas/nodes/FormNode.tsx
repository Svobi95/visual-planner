import NodeWrapper from './NodeWrapper'
import { Text } from '../../catalyst/text'
import { DocumentIcon } from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { type FormNodeData } from '../../../../types/types'
import { cn } from '~/utils/common-utils'
import { Badge } from '../../catalyst/badge'
import { api } from '~/trpc/react'

interface FormNodeProps {
  id: string
  data: FormNodeData
  selected: boolean
}

const FormNode: React.FC<FormNodeProps> = ({ id, data, selected }) => {
  const { data: formData } = api.digital.getSingleForm.useQuery({
    id: id,
  })

  return (
    <NodeWrapper id={id} isSelected={selected}>
      <div
        className={cn(
          'align-center flex flex-col gap-2 rounded-md px-4 px-4 py-3',
          selected && 'bg-core-purple-ultralight text-core-purple-dark',
        )}
      >
        <div className={'align-center flex gap-2 rounded-t-md'}>
          <Icon size={'md'}>
            <DocumentIcon />
          </Icon>
          <Text
            className={cn(
              'truncate font-medium',
              selected && '!text-core-purple-dark',
            )}
          >
            {formData?.name ?? data.name}
          </Text>
        </div>
        <Text className="text-sm font-medium text-content-secondary dark:text-content-secondary">
          {formData?.digitalEntityFormFields.length ?? 0} Items
        </Text>
        <Badge className="w-[41px]" color="pink">
          Form
        </Badge>
      </div>
    </NodeWrapper>
  )
}

export default FormNode
