import React from 'react'

export interface FormErrorMessageProps {
  message: string | undefined
}

export const FormTextHelper: React.FC<FormErrorMessageProps> = ({ message }) =>
  message ? (
    <p className={'text-content-tertiary mt-2 block text-left text-sm'}>
      {message}
    </p>
  ) : null
