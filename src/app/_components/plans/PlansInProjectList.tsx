'use client'

import { type PlanDefinition } from '@prisma/client'
import { Table, TableBody, TableCell, TableRow } from '../catalyst/table'
import { Icon } from '../elements/Icon'
import { TrashIcon } from '@heroicons/react/16/solid'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import DeletePlanModal from './DeletePlanModal'

interface PlansInProjectListProps {
  plans: PlanDefinition[]
}

const PlansInProjectList: React.FC<PlansInProjectListProps> = ({ plans }) => {
  const [deletedPlan, setDeletedPlan] = useState<PlanDefinition | undefined>(
    undefined,
  )
  const router = useRouter()

  const handlePlanClicked = (planId: string) => {
    router.push(`/plans/${planId}`)
  }

  const handlePlanDeleted = () => {
    setDeletedPlan(undefined)
  }

  return (
    <div className="w-full">
      <Table>
        <TableBody>
          {plans.map((plan) => (
            <TableRow key={plan.id}>
              <TableCell
                className="cursor-pointer !px-8"
                onClick={() => handlePlanClicked(plan.id)}
              >
                {plan.name}
              </TableCell>
              <TableCell className="w-16">
                <Icon size="md">
                  <TrashIcon onClick={() => setDeletedPlan(plan)} />
                </Icon>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {deletedPlan && (
        <DeletePlanModal
          onCancel={() => setDeletedPlan(undefined)}
          onDeleted={handlePlanDeleted}
          planId={deletedPlan.id}
          planName={deletedPlan.name}
        />
      )}
    </div>
  )
}

export default PlansInProjectList
