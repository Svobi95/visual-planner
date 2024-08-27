import {
  ArrowsPointingOutIcon,
  LockClosedIcon,
  LockOpenIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/16/solid'
import { Icon } from '../elements/Icon'
import { Controls, type Edge, useReactFlow } from 'reactflow'
import { type SimpleNode } from '~/types/canvas-types'

interface CanvasControlsProps {
  isLocked: boolean
  toggleLocked: () => void
  selectedNode: SimpleNode | undefined
  onDeleteNode: (node: SimpleNode) => void
  onCopyNode: (node: SimpleNode) => void
  selectedEdge: Edge | undefined
  onDeleteEdge: (edge: Edge) => void
}

type ControlType = 'zoomIn' | 'zoomOut' | 'fitView' | 'lock'
const CONTROL_BUTTONS: {
  type: ControlType
  icon: JSX.Element
}[] = [
  {
    type: 'zoomIn',
    icon: <PlusIcon />,
  },
  {
    type: 'zoomOut',
    icon: <MinusIcon />,
  },
  {
    type: 'fitView',
    icon: <ArrowsPointingOutIcon />,
  },
  {
    type: 'lock',
    icon: <LockClosedIcon />,
  },
]

const CanvasControls: React.FC<CanvasControlsProps> = ({
  isLocked,
  toggleLocked,
  selectedNode,
  onDeleteNode,
  selectedEdge,
  onDeleteEdge,
  onCopyNode,
}) => {
  const { zoomOut, zoomIn, fitView } = useReactFlow()
  const onControlButtonClick = (controlType: ControlType) => {
    switch (controlType) {
      case 'zoomIn':
        zoomIn()
        break
      case 'zoomOut':
        zoomOut()
        break
      case 'fitView':
        fitView()
        break
      case 'lock':
        toggleLocked()
        break

      default:
        break
    }
  }
  return (
    <Controls
      position="top-left"
      className="align-stretch flex items-center justify-between gap-2 rounded-md border border-border-primary bg-background-primary-default p-2"
      showInteractive={false}
      showFitView={false}
      showZoom={false}
    >
      {CONTROL_BUTTONS.map((control) => (
        <div
          key={control.type}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded hover:bg-background-secondary-default"
          onClick={() => onControlButtonClick(control.type)}
        >
          <Icon size="md">
            {control.type === 'lock' && !isLocked ? (
              <LockOpenIcon />
            ) : (
              control.icon
            )}
          </Icon>
        </div>
      ))}
      {(!!selectedNode || !!selectedEdge) && (
        <>
          <div className="inline-block h-[32px] w-[1px] self-stretch rounded-sm bg-border-primary"></div>
          {selectedNode ? (
            <div
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded hover:bg-background-secondary-default"
              onClick={() => {
                onCopyNode(selectedNode)
              }}
            >
              <Icon size="md">
                <DocumentDuplicateIcon />
              </Icon>
            </div>
          ) : null}
          <div
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded hover:bg-background-secondary-default"
            onClick={() => {
              if (selectedNode) onDeleteNode(selectedNode)
              else if (selectedEdge) onDeleteEdge(selectedEdge)
            }}
          >
            <Icon size="md">
              <TrashIcon />
            </Icon>
          </div>
        </>
      )}
    </Controls>
  )
}

export default CanvasControls
