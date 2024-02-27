import { cva, type VariantProps } from 'class-variance-authority'
import { type PropsWithChildren } from 'react'
import { cn } from '~/utils/common-utils'

const iconVariants = cva('', {
  variants: {
    size: {
      xs: '[&>svg]:w-[14px] [&>svg]:h-[14px] [&>svg]:stroke-[1.17px]',
      sm: '[&>svg]:w-[15px] [&>svg]:h-[15px] [&>svg]:stroke-[1.33px]',
      md: '[&>svg]:w-5 [&>svg]:h-5 [&>svg]:stroke-[1.67px]',
      lg: '[&>svg]:w-6 [&>svg]:h-6 [&>svg]:stroke-2',
      xl: '[&>svg]:w-7 [&>svg]:h-7 [&>svg]:stroke-[2.33px]',
      xxl: '[&>svg]:w-15 [&>svg]:h-15 [&>svg]:stroke-[2.33px]',
    },
    color: {
      default: 'text-gray-500 dark:text-gray-300',
      bold: 'text-gray-900 dark:text-white',
      subtle: 'text-gray-400 dark:text-gray-500',
      brand: 'text-primary-500 dark:text-primary-400',
      danger: 'text-error-500 dark:text-error-400',
      success: 'text-success-500 dark:text-success-400',
      warning: 'text-warning-500 dark:text-warning-400',
      accent: 'text-cyan-400 dark:text-cyan-500',
      informational: 'text-brand-500 dark:text-brand-400',
      dark: 'text-gray-900',
      light: 'text-white',
    },
  },
})

type IconProps = VariantProps<typeof iconVariants> & PropsWithChildren

export function Icon({ size, color, children }: IconProps) {
  return (
    <span className={cn(iconVariants({ size, color }), 'cursor-pointer')}>
      {children}
    </span>
  )
}
