import {
  DigitalEntityDefinition,
  TransformationDefinition,
} from '@prisma/client'
import TransformationDetailRightMenu from '../transformations/TransformationDetailRightMenu'

type PlanRightMenuContentProps =
  | {
      type: 'transformation'
      data: TransformationDefinition
    }
  | {
      type: 'input'
      data: DigitalEntityDefinition
    }

const PlanRightMenuContent: React.FC<PlanRightMenuContentProps> = ({
  type,
  data,
}) => {
  if (type === 'transformation') {
    return <TransformationDetailRightMenu transformation={data} />
  }

  return <div></div>
}

export default PlanRightMenuContent
