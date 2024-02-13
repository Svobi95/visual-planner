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
    <label className="text-content-primary mb-2 flex items-center gap-1 font-semibold">
      {children}
      {required && <div className="text-icons-danger">*</div>}
    </label>
  )
}

export default Label
