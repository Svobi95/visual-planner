import { api } from '~/trpc/server'
import withAuth from '../../_components/auth/withAuth'
import PlanDetail from '~/app/_components/plans/PlanDetail'

const Plan = async ({ params }: { params: { planId: string } }) => {
  const plan = await api.plan.getSingle.query({ id: params.planId })

  return <PlanDetail plan={plan} />
}

export default withAuth(Plan)
