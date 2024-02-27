import React, { type ReactNode } from 'react'

interface LabelProps {
  children: ReactNode
  /**
   * Add star suffix indicates input is requred
   * @default false
   */
  required?: boolean
}

const Label: React.FC<LabelProps> = ({ children, required = false }) => {
  return (
    <label className="mb-2 flex items-center gap-1 font-semibold text-content-primary">
      {children}
      {required && <div className="text-border-error">*</div>}
    </label>
  )
}

export default Label
