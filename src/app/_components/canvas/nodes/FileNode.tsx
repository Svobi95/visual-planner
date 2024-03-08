import NodeWrapper from './NodeWrapper'
import { Text } from '../../catalyst/text'
import { DocumentIcon } from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { cn } from '~/utils/common-utils'
import { type FileNodeData } from '../../../../types/types'
import { Badge } from '../../catalyst/badge'
import { api } from '~/trpc/react'

interface FileNodeProps {
  id: string
  data: FileNodeData
  selected: boolean
}

const FileNode: React.FC<FileNodeProps> = ({ id, data, selected }) => {
  const { data: fileData } = api.digital.getSingleFile.useQuery({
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
            {fileData?.name ?? data.name}
          </Text>
        </div>
        {fileData?.fileTypes && (
          <Text className="text-sm font-medium text-content-secondary dark:text-content-secondary">
            {fileData.fileTypes}
          </Text>
        )}
        <Badge className="w-[41px]" color="indigo">
          File
        </Badge>
      </div>
    </NodeWrapper>
  )
}

export default FileNode
