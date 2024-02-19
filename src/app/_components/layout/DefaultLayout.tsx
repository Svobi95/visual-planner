'use client'

import Navbar from './Navbar'

const DefaultLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <div className="h-full">
        <Navbar />
        <main className="h-[calc(100%-56px)] bg-background-primary-default p-8">
          {children}
        </main>
      </div>
    </>
  )
}

export default DefaultLayout
