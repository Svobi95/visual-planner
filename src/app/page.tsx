import { api } from '~/trpc/server'
import withAuth from './_components/auth/withAuth'
import ProjectsTable from './_components/projects/ProjectsTable'

const Home = async () => {
  const projects = await api.project.getAll.query()

  return (
    <div className="h-full p-8">
      <ProjectsTable projects={projects.data} count={projects.count} />
    </div>
  )
}

export default withAuth(Home)
