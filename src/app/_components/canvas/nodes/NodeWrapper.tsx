import { type PropsWithChildren } from 'react'
import { Handle, Position } from 'reactflow'
import { cn } from '~/utils/common-utils'

interface NodeWrapperProps extends PropsWithChildren {
  id: string
  isSelected: boolean
}

const NodeWrapper: React.FC<NodeWrapperProps> = ({
  id,
  isSelected,
  children,
}) => {
  return (
    <>
      <Handle
        id={`${id}-target`}
        type="target"
        position={Position.Left}
        className="left-[-5px] size-3 border-core-purple-default bg-core-purple-default"
        isConnectable
      />
      <div
        className={cn(
          'w-[200px] rounded-lg border border-border-inverse-primary bg-background-primary-default ',
          isSelected && 'border-core-purple-light',
        )}
        draggable={false}
      >
        {children}
      </div>
      <Handle
        id={`${id}-source`}
        type="source"
        position={Position.Right}
        className="right-[-5px] size-3 border-core-purple-default bg-core-purple-default"
        isConnectable
      />
    </>
  )
}

export default NodeWrapper
