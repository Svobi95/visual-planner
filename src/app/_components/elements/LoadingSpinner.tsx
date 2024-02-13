import { IconLoader2, type TablerIconsProps } from '@tabler/icons-react'

import { cn } from '~/utils/common-utils'

export function LoadingSpinner({ className, ...props }: TablerIconsProps) {
  return <IconLoader2 className={cn('animate-spin', className)} {...props} />
}
