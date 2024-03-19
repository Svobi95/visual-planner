import {
  Input as HeadlessInput,
  type InputProps as HeadlessInputProps,
} from '@headlessui/react'
import { clsx } from 'clsx'
import { forwardRef } from 'react'
import Label from '../elements/form/Label'
import { FormErrorMessage } from '../elements/form/FormErrorMessage'
import { FormTextHelper } from '../elements/form/FormTextHelper'
import { type FieldValues, type FieldPath, Controller } from 'react-hook-form'
import { cn } from '~/utils/common-utils'

const dateTypes = ['date', 'datetime-local', 'month', 'time', 'week']

export type TextInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = HeadlessInputProps & {
  name: TName
  label?: string | React.ReactNode
  error?: string | undefined
  helperText?: string
  isHorizontalLayout?: boolean
}

export const Input = forwardRef<HTMLInputElement, TextInputProps>(
  function Input(
    {
      className,
      label,
      error,
      required,
      helperText,
      isHorizontalLayout,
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
            'relative block w-full',

            // Background color + shadow applied to inset pseudo element, so shadow blends with border in light mode
            'before:absolute before:inset-px before:rounded-[calc(theme(borderRadius.lg)-1px)] before:bg-white before:shadow',

            // Background color is moved to control and shadow is removed in dark mode so hide `before` pseudo
            'dark:before:hidden',

            // Focus ring
            'after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-inset after:ring-transparent sm:after:focus-within:ring-2 sm:after:focus-within:ring-core-purple-default',

            // Disabled state
            'has-[[data-disabled]]:opacity-50 before:has-[[data-disabled]]:bg-zinc-950/5 before:has-[[data-disabled]]:shadow-none',

            // Invalid state
            'before:has-[[data-invalid]]:shadow-red-500/10',
          ])}
        >
          <HeadlessInput
            ref={ref}
            invalid={!!error}
            className={clsx([
              // Date classes
              props.type &&
                dateTypes.includes(props.type) && [
                  '[&::-webkit-datetime-edit-fields-wrapper]:p-0',
                  '[&::-webkit-date-and-time-value]:min-h-[1.5em]',
                  '[&::-webkit-datetime-edit]:inline-flex',
                  '[&::-webkit-datetime-edit]:p-0',
                  '[&::-webkit-datetime-edit-year-field]:p-0',
                  '[&::-webkit-datetime-edit-month-field]:p-0',
                  '[&::-webkit-datetime-edit-day-field]:p-0',
                  '[&::-webkit-datetime-edit-hour-field]:p-0',
                  '[&::-webkit-datetime-edit-minute-field]:p-0',
                  '[&::-webkit-datetime-edit-second-field]:p-0',
                  '[&::-webkit-datetime-edit-millisecond-field]:p-0',
                  '[&::-webkit-datetime-edit-meridiem-field]:p-0',
                ],

              // Basic layout
              'relative block w-full appearance-none rounded-lg px-[calc(theme(spacing[3.5])-1px)] py-[calc(theme(spacing[2.5])-1px)] sm:px-[calc(theme(spacing[3])-1px)] sm:py-[calc(theme(spacing[1.5])-1px)]',

              // Typography
              'text-base/6 font-medium text-zinc-950 placeholder:text-content-tertiary sm:text-sm/6 dark:text-white',

              // Border
              'border border-zinc-950/10 data-[hover]:border-zinc-950/20 dark:border-white/10 dark:data-[hover]:border-white/20',

              // Background color
              'bg-transparent dark:bg-white/5',

              // Focus
              'focus:border focus:border-core-purple-default focus:ring-core-purple-default focus:data-[hover]:border-core-purple-default focus:dark:border-core-purple-default focus:dark:data-[hover]:border-core-purple-default',

              // Hide default focus styles
              'focus:outline-none',

              // Invalid state
              'data-[invalid]:border-red-500 data-[invalid]:data-[hover]:border-red-500 data-[invalid]:dark:border-red-500 data-[invalid]:data-[hover]:dark:border-red-500',

              // Disabled state
              'data-[disabled]:border-zinc-950/20 dark:data-[hover]:data-[disabled]:border-white/15 data-[disabled]:dark:border-white/15 data-[disabled]:dark:bg-white/[2.5%]',
            ])}
            {...props}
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

const InputControlled = forwardRef(
  <TFieldValues extends FieldValues = FieldValues>(
    {
      name,
      label,
      disabled,
      defaultValue,
      helperText,
      onChange: onChangeHandle,
      ...rest
    }: TextInputProps<TFieldValues>,
    ref: React.Ref<HTMLInputElement> | undefined,
  ) => {
    return (
      <Controller
        name={name || ''}
        defaultValue={defaultValue}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          return (
            <Input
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

InputControlled.displayName = 'InputControlled'

export default InputControlled
