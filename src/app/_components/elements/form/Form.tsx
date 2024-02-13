/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */

import React, { createElement } from 'react'
import { type ReactNode } from 'react'
import {
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form'
import Button, { type ButtonProps } from '../Button'
import { cn } from '~/utils/common-utils'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'

export interface FormActionButtonProps<TFormValues extends FieldValues>
  extends Pick<
    FormProps<TFormValues>,
    'onClose' | 'onDelete' | 'onDeleteLabel' | 'buttonLabel' | 'isLoading'
  > {
  /**
   * Specifies the action on form submission.
   * If using react-hook-form, simply pass `true` as the form itself will handle the submit logic via `handleSubmit`.
   * Otherwise, provide a function to handle the submit event.
   */
  onSubmit?: boolean | ((e: React.MouseEvent<HTMLButtonElement>) => void)
  disabled?: boolean
  disableReason?: string
  step?: {
    currentStep: number
    maxStep: number
    onBackClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
    onNextClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
    disabled?: boolean
  }
  /* Color of primary button */
  primaryActionColor?: ButtonProps['color']
}

export const FormActionButton = <TFormValues extends FieldValues>({
  onClose,
  onSubmit,
  buttonLabel,
  onDelete,
  onDeleteLabel,
  isLoading,
  disabled,
  disableReason,
  step,
  primaryActionColor = 'primary',
}: FormActionButtonProps<TFormValues>) => {
  const currentStep = Math.min(
    Math.max(step?.currentStep ?? 0, 0),
    (step?.maxStep ?? 1) - 1,
  )
  const isStepActive = step && currentStep !== (step?.maxStep ?? 1) - 1

  const StepButtons: React.FC = () => (
    <div className="flex gap-4">
      {currentStep !== 0 && (
        <Button
          iconLeft={<IconArrowLeft />}
          variant="outlined"
          color="neutral"
          onClick={step?.onBackClick}
        >
          Back
        </Button>
      )}
      <Button
        iconRight={<IconArrowRight />}
        onClick={step?.onNextClick}
        disabled={step?.disabled}
      >
        Next
      </Button>
    </div>
  )

  return (
    <div className="flex w-full justify-between gap-10">
      {onDelete && (
        <Button variant="link" color="danger" onClick={onDelete}>
          {onDeleteLabel ?? 'Delete'}
        </Button>
      )}
      <div
        className={`ml-auto flex ${onDelete ? 'gap-4' : 'gap-9'} ${
          isStepActive ? 'w-full justify-between' : ''
        }`}
      >
        {onClose && (
          <Button
            onClick={onClose}
            variant={onDelete ? 'outlined' : 'link'}
            color="neutral"
          >
            Cancel
          </Button>
        )}
        {isStepActive ? (
          <StepButtons />
        ) : (
          onSubmit && (
            <Button
              disableReason={disableReason}
              disabled={isLoading ?? disabled}
              type="submit"
              color={primaryActionColor}
              onClick={(e) => {
                // Invoke onSubmit callback for use-cases where this component is not integrated with React Hook Form
                onSubmit && typeof onSubmit === 'function' && onSubmit(e)
              }}
            >
              {buttonLabel ?? 'Submit'}
            </Button>
          )
        )}
      </div>
    </div>
  )
}

export interface FormProps<TFormValues extends FieldValues>
  extends Omit<React.HTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  defaultValues?: Record<string, number | string | boolean>
  children?: ReactNode
  buttonLabel?: string
  onClose?: () => void
  onDelete?: () => void
  onDeleteLabel?: string
  /**
   * The method to be called when the form is submitted.
   *  If not provided, the submit button will be hidden and it's the developer's responsibility
   *  to manage any necessary actions triggered by the submission.
   */
  onSubmit?: SubmitHandler<TFormValues>
  isLoading?: boolean
  methods: UseFormReturn<TFormValues>
  hideActionButtons?: boolean
  disabled?: boolean
}

//inspired by https://react-hook-form.com/advanced-usage/#SmartFormComponent
const Form = <TFormValues extends FieldValues>({
  buttonLabel = 'Submit',
  children,
  onClose,
  onDelete,
  onDeleteLabel,
  onSubmit,
  isLoading,
  methods,
  className,
  disabled = false,
  hideActionButtons = false,
  ...rest
}: FormProps<TFormValues>) => {
  const { handleSubmit, control } = methods
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={onSubmit ? handleSubmit(onSubmit) : undefined}
        className={cn('space-y-6', className)}
        {...rest}
      >
        {Array.isArray(children)
          ? children.map((child) => {
              //difference between Input component (will have name) and regular component
              return child?.props?.name
                ? createElement(child.type, {
                    ...{
                      ...child.props,
                      key: child.props.name as string,
                      control,
                    },
                  })
                : child
            })
          : children}
        {!hideActionButtons && (
          <FormActionButton
            onSubmit={!!onSubmit}
            buttonLabel={buttonLabel}
            onClose={onClose}
            onDelete={onDelete}
            onDeleteLabel={onDeleteLabel}
            isLoading={isLoading}
            disabled={disabled}
          />
        )}
      </form>
    </FormProvider>
  )
}

export default Form
