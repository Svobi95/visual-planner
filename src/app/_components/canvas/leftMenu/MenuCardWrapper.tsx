import { type PropsWithChildren } from 'react'
import { cn } from '~/utils/common-utils'

interface MenuCardWrapperProps extends PropsWithChildren {
  dashedBorder?: boolean
  size: 'default' | 'small'
}

const MenuCardWrapper: React.FC<MenuCardWrapperProps> = ({
  size = 'default',
  dashedBorder,
  children,
}) => {
  return (
    <div
      className={cn(
        dashedBorder && 'border-dashed',
        'border-border-inverse-primary h-[76px] w-[200px] cursor-pointer rounded-lg border px-4 py-3',
        size === 'small' && 'h-11',
      )}
    >
      {children}
    </div>
  )
}

export default MenuCardWrapper
