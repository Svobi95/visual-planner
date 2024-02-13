'use client'

import Navbar from './Navbar'

const DefaultLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <div className="h-full">
        <div className="h-full text-white">
          <Navbar />
          <main className="p-8 text-white">{children}</main>
        </div>
      </div>
    </>
  )
}

export default DefaultLayout
