import { type PropsWithChildren } from 'react'

const LeftMenuWrapper: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="w-[232px] rounded-r-xl border-y border-r border-border-primary">
      {children}
    </div>
  )
}

export default LeftMenuWrapper
