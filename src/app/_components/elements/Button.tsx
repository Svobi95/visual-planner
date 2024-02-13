import React, { type PropsWithChildren, type ReactNode } from 'react'

import { ConditionalTooltip } from './Tooltip'
import { cn } from '~/utils/common-utils'
import { Icon } from './Icon'
import { LoadingSpinner } from './LoadingSpinner'

export type ButtonColors = 'primary' | 'neutral' | 'danger'
type OutlinedButtonColors = ButtonColors | 'always-black' | 'always-white'

export interface ButtonCommonProps {
  /* Size of the button (micro, small, medium, large) */
  size?: 'xs' | 'sm' | 'base' | 'l' | 'xl'

  /* HTML type attribute (button, submit) */
  type?: 'button' | 'submit'

  /* Whether the button is icon-only */
  iconOnly?: boolean

  /* Optional icon to display on the left */
  iconLeft?: ReactNode

  /* Optional icon to display on the right */
  iconRight?: ReactNode

  /* Whether the button is disabled */
  disabled?: boolean

  /* Additional CSS classes */
  className?: string

  /* Reason the button is disabled, if applicable */
  disableReason?: string

  /* Event handler for the onBlur event */
  onBlur?: () => void

  /* Event handler for the onClick event */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void

  /* Whether the button is in a loading state */
  loading?: boolean
}

interface AllButtonProps extends ButtonCommonProps {
  /* Variant options for the button */
  variant?: 'default' | 'outlined' | 'plain'

  /* Color options for the button */
  color?: ButtonColors | OutlinedButtonColors
}

export type ButtonProps = AllButtonProps

const Button = React.forwardRef<
  HTMLButtonElement,
  PropsWithChildren<ButtonProps>
>(
  (
    {
      size = 'base',
      variant = 'default',
      color = 'primary',
      type = 'button',
      iconOnly,
      iconLeft,
      iconRight,
      disabled = false,
      children,
      className = '',
      disableReason,
      onBlur,
      onClick,
      loading = false,
    },
    ref,
  ) => {
    // class based on size
    let sizeClass = ''
    if (!iconOnly) {
      switch (size) {
        case 'xs':
          sizeClass = 'py-1 px-3 text-xs'
          break
        case 'sm':
          sizeClass = 'py-1 px-3 text-sm'
          break
        case 'base':
          sizeClass = 'py-2 px-4 text-base'
          break
        case 'l':
          sizeClass = 'py-3 px-5 text-lg'
          break
        case 'xl':
          sizeClass = 'py-4 px-6 text-xl'
          break
      }
    } else {
      switch (size) {
        case 'xs':
          sizeClass = 'text-xs max-h-[26px]'
        case 'sm':
          sizeClass = 'p-2 text-sm'
          break
        case 'base':
          sizeClass = 'p-[10px] text-base'
          break
        case 'l':
          sizeClass = 'p-[14px] text-lg'
          break
        case 'xl':
          sizeClass = 'p-[16px] text-xl'
          break
      }
    }

    // class based on variant
    let variantClass = ''
    switch (color) {
      case 'primary':
        switch (variant) {
          case 'default':
            variantClass = `bg-button-primary-bg border border-button-primary-border hover:bg-button-primary-hover text-content-inverse-primary font-semibold disabled:bg-button-primary-bg/50`
            break
          case 'outlined':
            variantClass = `border border-button-outlined-border bg-button-outlined-bg hover:bg-button-outlined-hover !disabled:text-content-secondary`
            break
          case 'plain':
            variantClass = `text-text-button-secondary-brand hover:bg-background-button-secondary-brand-hover hover:text-text-button-secondary-hover disabled:bg-background-button-secondary-brand-disabled disabled:text-text-button-secondary-disabledOnWhiteBg dark:disabled:text-text-button-secondary-disabledOnColorBg disabled:bg-transparent`
            break
        }
        break
    }

    return (
      <ConditionalTooltip
        enabled={disabled && !!disableReason}
        content={disableReason}
        placement="bottom"
        className="py-2"
      >
        <button
          type={type}
          className={cn(
            sizeClass,
            variantClass,
            { 'cursor-not-allowed': disabled },
            { 'cursor-wait': loading },
            'inline-flex items-center gap-2 rounded-lg font-semibold transition-all',
            className,
          )}
          onClick={(e) => {
            if (!(disabled || loading)) {
              onClick && onClick(e)
            }
          }}
          onBlur={onBlur}
          disabled={disabled || loading}
          ref={ref}
        >
          {loading ? (
            <Icon size="md">
              <LoadingSpinner />
            </Icon>
          ) : iconLeft ? (
            iconLeft
          ) : null}
          {children}
          {!!iconRight && iconRight}
        </button>
      </ConditionalTooltip>
    )
  },
)

Button.displayName = 'Button'

export default Button
