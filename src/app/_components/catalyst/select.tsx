import {
  Select as HeadlessSelect,
  type SelectProps as HeadlessSelectProps,
} from '@headlessui/react'
import { clsx } from 'clsx'
import { forwardRef } from 'react'
import { Controller, type FieldPath, type FieldValues } from 'react-hook-form'
import { FormErrorMessage } from '../elements/form/FormErrorMessage'
import { FormTextHelper } from '../elements/form/FormTextHelper'
import { cn } from '~/utils/common-utils'
import Label from '../elements/form/Label'

export type SelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = HeadlessSelectProps & {
  name: TName
  label?: string | React.ReactNode
  error?: string | undefined
  helperText?: string
  isHorizontalLayout?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      label,
      error,
      required,
      helperText,
      isHorizontalLayout,
      className,
      multiple,
      ...props
    },
    ref,
  ) {
    return (
      <div
        className={cn(
          'w-full ',
          isHorizontalLayout && 'flex items-center justify-between',
        )}
      >
        {label && <Label required={required}>{label}</Label>}

        <span
          data-slot="control"
          className={clsx([
            className,

            // Basic layout
            'group relative block w-full',

            // Background color + shadow applied to inset pseudo element, so shadow blends with border in light mode
            'before:absolute before:inset-px before:rounded-[calc(theme(borderRadius.lg)-1px)] before:bg-white before:shadow',

            // Background color is moved to control and shadow is removed in dark mode so hide `before` pseudo
            'dark:before:hidden',

            // Focus ring
            'rounded-lg ring-inset ring-transparent has-[[data-focus]]:ring-2 has-[[data-hover]]:ring-2  has-[[data-focus]]:ring-core-purple-default has-[[data-hover]]:ring-core-purple-default',

            // Disabled state
            'has-[[data-disabled]]:opacity-50 before:has-[[data-disabled]]:bg-zinc-950/5 before:has-[[data-disabled]]:shadow-none',
          ])}
        >
          <HeadlessSelect
            ref={ref}
            multiple={multiple}
            {...props}
            className={clsx([
              // Basic layout
              'relative block w-full appearance-none rounded-lg py-[calc(theme(spacing[2.5])-1px)] sm:py-[calc(theme(spacing[1.5])-1px)]',

              // Horizontal padding
              multiple
                ? 'px-[calc(theme(spacing[3.5])-1px)] sm:px-[calc(theme(spacing.3)-1px)]'
                : 'pl-[calc(theme(spacing[3.5])-1px)] pr-[calc(theme(spacing.10)-1px)] sm:pl-[calc(theme(spacing.3)-1px)] sm:pr-[calc(theme(spacing.9)-1px)]',

              // Options (multi-select)
              '[&_optgroup]:font-semibold',

              // Typography
              'text-base/6 text-zinc-950 placeholder:text-zinc-500 sm:text-sm/6 dark:text-white dark:*:text-white',

              // Border
              'border border-zinc-950/10 data-[hover]:border-zinc-950/20 dark:border-white/10 dark:data-[hover]:border-white/20 ',

              // Focus
              'focus:border focus:border-core-purple-default focus:ring-core-purple-default focus:data-[hover]:border-core-purple-default focus:dark:border-core-purple-default focus:dark:data-[hover]:border-core-purple-default',

              // Background color
              'bg-transparent dark:bg-white/5 dark:*:bg-zinc-800',

              // Hide default focus styles
              'focus:outline-none',

              // Invalid state
              'data-[invalid]:border-red-500 data-[invalid]:data-[hover]:border-red-500 data-[invalid]:dark:border-red-600 data-[invalid]:data-[hover]:dark:border-red-600',

              // Disabled state
              'data-[disabled]:border-zinc-950/20 data-[disabled]:opacity-100 dark:data-[hover]:data-[disabled]:border-white/15 data-[disabled]:dark:border-white/15 data-[disabled]:dark:bg-white/[2.5%]',
            ])}
          />
        </span>
        {error ? (
          <FormErrorMessage message={error} />
        ) : (
          <FormTextHelper message={helperText} />
        )}
      </div>
    )
  },
)

const SelectControlled = forwardRef(
  <TFieldValues extends FieldValues = FieldValues>(
    {
      name,
      label,
      disabled,
      defaultValue,
      helperText,
      onChange: onChangeHandle,
      ...rest
    }: SelectProps<TFieldValues>,
    ref: React.Ref<HTMLSelectElement> | undefined,
  ) => {
    return (
      <Controller
        name={name || ''}
        defaultValue={defaultValue}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          return (
            <Select
              {...rest}
              name={name}
              label={label}
              // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
              value={value ?? ''}
              error={error ? error.message : undefined}
              disabled={disabled}
              helperText={helperText}
              ref={ref}
              onChange={(value) => {
                onChange(value)
                onChangeHandle && onChangeHandle(value)
              }}
            />
          )
        }}
      />
    )
  },
)

SelectControlled.displayName = 'InputControlled'

export default SelectControlled
