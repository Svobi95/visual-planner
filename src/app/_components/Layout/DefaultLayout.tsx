'use client'

import Navbar from './Navbar'

// test

const DefaultLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <div className="h-full">
        <div className="text-white h-full">
          <Navbar />
          <main className="text-white p-8">{children}</main>
        </div>
      </div>
    </>
  )
}

export default DefaultLayout
