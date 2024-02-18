import { api } from '~/trpc/server'
import withAuth from '../../_components/auth/withAuth'
import ProjectOverview from '~/app/_components/projects/ProjectOverview'

const ProjectDetail = async ({ params }: { params: { projectId: string } }) => {
  const project = await api.project.getSingle.query({ id: params.projectId })

  return <ProjectOverview project={project} />
}

export default withAuth(ProjectDetail)
