import React from 'react'

export interface FormErrorMessageProps {
    message: unknown
}

export function FormErrorMessage({ message }: FormErrorMessageProps) {
    if (!message) {
        return null
    }
    return (
        <p className='mt-1 block text-left text-sm text-text-input-errorMessage'>
            {typeof message === 'string' ? message : JSON.stringify(message)}
        </p>
    )
}
