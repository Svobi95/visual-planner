import { api } from '~/trpc/server'
import withAuth from '../_components/auth/withAuth'
import ProjectsTable from '../_components/projects/ProjectsTable'

const Projects = async () => {
  const projects = await api.project.getAll.query()

  return <ProjectsTable projects={projects} />
}

export default withAuth(Projects)
