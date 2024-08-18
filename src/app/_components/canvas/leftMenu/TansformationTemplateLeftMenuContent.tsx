'use client'

import { CubeIcon, DocumentIcon } from '@heroicons/react/16/solid'
import { Icon } from '../../elements/Icon'
import { useState } from 'react'
import { cn } from '~/utils/common-utils'
import DocumentsTab from './tabs/DocumentsTab'
import ProductsTab from './tabs/ProductsTab'
import TransformationsCard from './menuCards/TransformationCard'

type SelectedTab = 'documents' | 'products'

const TABS: { name: SelectedTab; icon: JSX.Element }[] = [
  {
    name: 'documents',
    icon: <DocumentIcon />,
  },
  {
    name: 'products',
    icon: <CubeIcon />,
  },
]

const TransformationTemplateLeftMenuContent: React.FC = ({}) => {
  const [selectedTab, setSelectedTab] = useState<SelectedTab>('documents')

  return (
    <div className="px-4 pt-4">
      <TransformationsCard
        name="New transformation"
        inputsCount={0}
        outputCount={0}
      />
      <div className="mt-4 flex items-center justify-start gap-4 px-4">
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
      <div className="mt-4">
        {selectedTab === 'documents' && <DocumentsTab />}
        {selectedTab === 'products' && <ProductsTab />}
      </div>
    </div>
  )
}

export default TransformationTemplateLeftMenuContent
