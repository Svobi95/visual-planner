import { api } from '~/trpc/server'
import withAuth from '../../_components/auth/withAuth'
import TemplateDetail from '../../_components/templates/TemplateDetail'

const TransformationTemplate = async ({
  params,
}: {
  params: { templateId: string }
}) => {
  const template = await api.template.getSingleTransformationTemplate.query({
    id: params.templateId,
  })

  return <TemplateDetail template={template} />
}

export default withAuth(TransformationTemplate)
