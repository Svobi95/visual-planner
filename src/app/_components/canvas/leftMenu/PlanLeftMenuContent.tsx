'use client'

import {
  ArrowPathRoundedSquareIcon,
  CubeIcon,
  DocumentIcon,
} from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { useState } from 'react'
import { cn } from '~/utils/common-utils'
import TransformationsTab from './tabs/TransformationsTab'
import DocumentsTab from './tabs/DocumentsTab'
import ProductsTab from './tabs/ProductsTab'
import TransformationsCard from './menuCards/TransformationCard'

type SelectedTab = 'transformations' | 'documents' | 'products'

const TABS: { name: SelectedTab; icon: JSX.Element }[] = [
  {
    name: 'transformations',
    icon: <ArrowPathRoundedSquareIcon />,
  },
  {
    name: 'documents',
    icon: <DocumentIcon />,
  },
  {
    name: 'products',
    icon: <CubeIcon />,
  },
]

const PlanLeftMenuContent: React.FC = ({}) => {
  const [selectedTab, setSelectedTab] = useState<SelectedTab>('transformations')

  return (
    <div className="flex max-h-full flex-col px-4 py-3">
      <TransformationsCard name="New transformation" />
      <div className="mt-3 flex items-center justify-center gap-4">
        {TABS.map((tab) => (
          <div
            key={tab.name}
            className={cn(
              selectedTab === tab.name &&
                'border-b-3 border-core-purple-dark text-core-purple-dark dark:border-core-purple-default dark:text-core-purple-default',
              'h-11 w-12',
            )}
            onClick={() => setSelectedTab(tab.name)}
          >
            <div className="flex h-full w-full cursor-pointer items-center justify-center rounded-lg hover:bg-background-tertiary-default ">
              <Icon size="md">{tab.icon}</Icon>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grow overflow-y-auto overflow-x-visible">
        {selectedTab === 'transformations' && <TransformationsTab />}
        {selectedTab === 'documents' && <DocumentsTab />}
        {selectedTab === 'products' && <ProductsTab />}
      </div>
    </div>
  )
}

export default PlanLeftMenuContent
