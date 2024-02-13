import React, {
  type RefObject,
  type InputHTMLAttributes,
  forwardRef,
} from 'react'
import { FormErrorMessage } from './FormErrorMessage'
import { type TextFieldControlledProps } from './FormInput'
import Label from './Label'
import { Controller, type FieldValues } from 'react-hook-form'
import { FormTextHelper } from './FormTextHelper'
import { cn } from '~/utils/common-utils'

export interface TextFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'size' | 'value' | 'onChange'
  > {
  type?: 'text' | 'number'
  password?: boolean
  label?: string | React.ReactNode
  placeholder?: string
  required?: boolean
  error?: string | undefined
  onChange?: (value: TextFieldProps['value']) => void
  disabled?: boolean
  value?: string | number | null
  helperText?: string
  startAdornment?: React.ReactNode
  endAdornment?: React.ReactNode
  className?: string
  inputSize?: 'sm' | 'md'
  isHorizontalLayout?: boolean
  ref?: RefObject<HTMLInputElement>
}

const parseDecimalNumber = (value: string) => {
  if (value === null || value === undefined || value.trim() === '') {
    return { success: true, data: null }
  }

  if (value.match(/^-?\d+\.$/)) {
    return { success: true, data: value }
  }

  const number = parseFloat(value.replace(',', '.'))

  if (isNaN(number)) {
    return { success: false, error: 'The value is not a valid number' }
  }

  return { success: true, data: number }
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      type,
      password,
      error,
      label,
      value,
      onChange,
      startAdornment,
      endAdornment,
      helperText,
      required,
      className,
      inputSize = 'md',
      isHorizontalLayout = false,
      disabled,
      ...rest
    },
    ref,
  ) => {
    return (
      <div
        className={cn(
          'w-full ',
          isHorizontalLayout && 'flex items-center justify-between',
        )}
      >
        {label && <Label required={required}>{label}</Label>}
        <div
          className={cn(
            'relative flex w-full items-center rounded-md shadow-sm',
            isHorizontalLayout && 'w-[120px]',
          )}
        >
          <input
            {...rest}
            ref={ref}
            type={password ? 'password' : 'text'}
            value={value ?? undefined}
            disabled={disabled}
            onChange={(e) => {
              if (type === 'number') {
                const parseValue = parseDecimalNumber(e.target.value)
                if (parseValue.success) {
                  let value = parseValue.data

                  if (!value) {
                    onChange?.(parseValue.data)
                    return
                  }

                  if (rest.min !== undefined && value < rest.min) {
                    value = rest.min
                  }
                  if (rest.max !== undefined && value > rest.max) {
                    value = rest.max
                  }

                  onChange?.(value ?? undefined)
                }
              } else {
                onChange?.(e.target.value)
              }
            }}
            aria-invalid={error ? 'true' : 'false'}
            className={cn(
              'hover:border-border-hover border-border-primary text-text-input-filled placeholder:text-content-tertiary focus:border-border-info w-full rounded-lg border bg-background-primary-default px-[14px] py-[9px] shadow-none transition-shadow focus:outline-none',
              error && 'border-border-error hover:border-border-error',
              disabled &&
                '!border-border-primary !text-content-tertiary !bg-background-secondary-default',
              inputSize === 'md' ? 'h-11 text-base' : 'h-9 text-sm',
              className,
              startAdornment && 'pl-8',
              endAdornment && 'pr-10',
            )}
          />
          {startAdornment && (
            <div
              className={`absolute left-2 my-auto ${
                inputSize === 'sm' ? 'text-sm' : 'text-base'
              }`}
            >
              {startAdornment}
            </div>
          )}
          {endAdornment && (
            <div
              className={`absolute right-2 my-auto ${
                inputSize === 'sm' ? 'text-sm' : 'text-base'
              }`}
            >
              {endAdornment}
            </div>
          )}
        </div>
        {error ? (
          <FormErrorMessage message={error} />
        ) : (
          <FormTextHelper message={helperText} />
        )}
      </div>
    )
  },
)

TextField.displayName = 'TextField'

export const TextFieldControlled = forwardRef(
  <TFieldValues extends FieldValues = FieldValues>(
    {
      name,
      label,
      disabled,
      defaultValue,
      helperText,
      onChange: onChangeHandle,
      isHorizontalLayout,
      password,
      ...rest
    }: TextFieldControlledProps<TFieldValues>,
    ref: React.Ref<HTMLInputElement> | undefined,
  ) => {
    return (
      <Controller
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          return (
            <TextField
              isHorizontalLayout={isHorizontalLayout}
              {...rest}
              password={password}
              label={label}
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

TextFieldControlled.displayName = 'TextFieldControlled'

export default TextField
