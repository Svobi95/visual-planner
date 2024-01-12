const UnauthenticatedLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <div className="h-full">
        <main className="h-full text-white">{children}</main>
      </div>
    </>
  )
}

export default UnauthenticatedLayout
