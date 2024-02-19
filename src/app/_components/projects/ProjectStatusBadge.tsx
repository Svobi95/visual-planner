import { type ProjectStatus } from '@prisma/client'
import { Badge } from '../catalyst/badge'

interface ProjectStatusBadgeProps {
  status: ProjectStatus
  icon?: React.ReactNode
}

const ProjectStatusBadge: React.FC<ProjectStatusBadgeProps> = ({
  status,
  icon,
}) => {
  switch (status) {
    case 'Draft':
      return <Badge color="zinc">Draft {icon && <>{icon}</>}</Badge>
    case 'ToApprove':
      return <Badge color="orange">To Approve {icon && <>{icon}</>}</Badge>
    case 'InProgress':
      return <Badge color="indigo">In Progress {icon && <>{icon}</>}</Badge>
    case 'Done':
      return <Badge color="emerald">Done {icon && <>{icon}</>}</Badge>

    default:
      break
  }
}

export default ProjectStatusBadge
