'use client'

import { type PlanDefinition } from '@prisma/client'
import { Table, TableBody, TableCell, TableRow } from '../catalyst/table'
import { Icon } from '../elements/Icon'
import { TrashIcon } from '@heroicons/react/16/solid'
import { useState } from 'react'
import DeletePlanModal from './DeletePlanModal'
import Link from 'next/link'

interface PlansInProjectListProps {
  plans: PlanDefinition[]
}

const PlansInProjectList: React.FC<PlansInProjectListProps> = ({ plans }) => {
  const [deletedPlan, setDeletedPlan] = useState<PlanDefinition | undefined>(
    undefined,
  )

  const handlePlanDeleted = () => {
    setDeletedPlan(undefined)
  }

  return (
    <div className="w-full">
      <Table>
        <TableBody>
          {plans.map((plan) => (
            <TableRow key={plan.id}>
              <TableCell className="!px-8">
                <Link
                  href={`/plans/${plan.id}`}
                  className="cursor-pointer hover:underline"
                >
                  {plan.name}
                </Link>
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
