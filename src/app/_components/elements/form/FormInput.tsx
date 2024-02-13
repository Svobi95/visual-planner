import {
  type FieldValues,
  type Control,
  type UseFormRegister,
  type Path,
  type PathValue,
  type FieldPath,
} from 'react-hook-form'
import { TextFieldControlled, type TextFieldProps } from './TextField'

export type FormInputValue = string | number | boolean | string[] | null
export interface FormInputProps {
  label: string | React.ReactNode
  id?: string
  name: string
  placeholder?: string
  required?: boolean
  error?: string | undefined
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: UseFormRegister<any>
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  disabled?: boolean
  value?: FormInputValue
  endAdornment?: React.ReactNode
  /**
   * Callback function that is triggered when the value of the watched input field changes.
   * Use this callback to react to changes in the input value from outside the component.
   * The current value of the input field is passed as an argument to the callback.
   *
   * This method is introduced to address integration issues with third-party components for the inputs.
   * In some cases, third-party components may not directly integrate with React Hook Form's watch functionality,
   * making it challenging to track changes in the input value. By using the `onWatch` callback, you can manually
   * react to value changes and synchronize the state with third-party components or perform additional actions.
   */
  onWatch?: (value: FormInputValue) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control?: Control<any, any>
}

export interface TextFieldControlledProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends TextFieldProps,
    Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      'name' | 'onChange' | 'onBlur' | 'defaultValue' | 'value'
    > {
  name: TName
  password?: boolean
  type?: 'text' | 'number'
  helperText?: string
  defaultValue?: PathValue<TFieldValues, FieldPath<TFieldValues>>
  forwardedRef?: React.ForwardedRef<HTMLInputElement>
  onChange?: (value: TextFieldProps['value']) => void
}

export type CombinedFormInputProps = TextFieldControlledProps

const FormInput: React.FC<CombinedFormInputProps> = (props) => {
  const { type } = props

  return <TextFieldControlled {...props} />
}

export default FormInput
