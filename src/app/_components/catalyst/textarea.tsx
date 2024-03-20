import {
  Textarea as HeadlessTextarea,
  type TextareaProps as HeadlessTextareaProps,
} from '@headlessui/react'
import { clsx } from 'clsx'
import { forwardRef } from 'react'
import { Controller, type FieldPath, type FieldValues } from 'react-hook-form'
import { FormErrorMessage } from '../elements/form/FormErrorMessage'
import { FormTextHelper } from '../elements/form/FormTextHelper'
import Label from '../elements/form/Label'
import { cn } from '~/utils/common-utils'

export type TextAreaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = HeadlessTextareaProps & {
  name: TName
  label?: string | React.ReactNode
  error?: string | undefined
  helperText?: string
  isHorizontalLayout?: boolean
  resizable?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function Textarea(
    {
      className,
      label,
      error,
      required,
      helperText,
      isHorizontalLayout,
      resizable = true,
      rows = 8,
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
          ])}
        >
          <HeadlessTextarea
            ref={ref}
            className={clsx([
              // Basic layout
              'relative block h-full w-full appearance-none rounded-lg px-[calc(theme(spacing[3.5])-1px)] py-[calc(theme(spacing[2.5])-1px)] sm:px-[calc(theme(spacing.3)-1px)] sm:py-[calc(theme(spacing[1.5])-1px)]',

              // Typography
              'text-base/6 text-zinc-950 placeholder:text-zinc-500 sm:text-sm/6 dark:text-white',

              // Border
              'border border-zinc-950/10 data-[hover]:border-zinc-950/20 dark:border-white/10 dark:data-[hover]:border-white/20',

              // Background color
              'bg-transparent dark:bg-white/5',

              // Hide default focus styles
              'focus:outline-none',

              // Focus
              'focus:border focus:border-core-purple-default focus:ring-core-purple-default focus:data-[hover]:border-core-purple-default focus:dark:border-core-purple-default focus:dark:data-[hover]:border-core-purple-default',

              // Invalid state
              'data-[invalid]:border-red-500 data-[invalid]:data-[hover]:border-red-500 data-[invalid]:dark:border-red-600 data-[invalid]:data-[hover]:dark:border-red-600',

              // Disabled state
              'disabled:border-zinc-950/20 disabled:dark:border-white/15 disabled:dark:bg-white/[2.5%] dark:data-[hover]:disabled:border-white/15',

              // Resizable
              resizable ? 'resize-y' : 'resize-none',
            ])}
            rows={rows}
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

const TextAreaControlled = forwardRef(
  <TFieldValues extends FieldValues = FieldValues>(
    {
      name,
      label,
      disabled,
      defaultValue,
      onChange: onChangeHandle,
      ...rest
    }: TextAreaProps<TFieldValues>,
    ref: React.Ref<HTMLTextAreaElement> | undefined,
  ) => {
    return (
      <Controller
        name={name || ''}
        defaultValue={defaultValue}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          return (
            <Textarea
              {...rest}
              name={name}
              label={label}
              // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
              value={value ?? ''}
              error={error ? error.message : undefined}
              disabled={disabled}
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

TextAreaControlled.displayName = 'TextAreaControlled'

export default TextAreaControlled
