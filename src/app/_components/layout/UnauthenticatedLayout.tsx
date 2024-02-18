const UnauthenticatedLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <div className="h-full">
        <main className="h-full">{children}</main>
      </div>
    </>
  )
}

export default UnauthenticatedLayout
