import { type PropsWithChildren } from 'react'

const RightMenuWrapper: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="max-h-full w-[350px] overflow-y-auto rounded-l-xl border-y border-l border-border-primary shadow-[-1px_0px_2px_-1px_rgba(0,0,0,0.1),1px_0px_3px_0px_rgba(0,0,0,0.1)]">
      {children}
    </div>
  )
}

export default RightMenuWrapper
