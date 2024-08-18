import { api } from '../../trpc/server'
import withAuth from '../_components/auth/withAuth'
import TemplatesTable from '../_components/templates/TemplatesTable'

const Templates = async () => {
  const tansformationTemplates =
    await api.template.getAllTransformationTemplates.query()

  return (
    <div className="h-full p-8">
      <TemplatesTable
        templates={tansformationTemplates.data}
        count={tansformationTemplates.count}
      />
    </div>
  )
}

export default withAuth(Templates)
