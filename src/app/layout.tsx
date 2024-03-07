import '~/styles/globals.css'

import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'
import { ToastContainer } from 'react-toastify'
import { TRPCReactProvider } from '~/trpc/react'
import DefaultLayout from './_components/layout/DefaultLayout'
import UnauthenticatedLayout from './_components/layout/UnauthenticatedLayout'
import { getServerAuthSession } from '~/server/auth'
import NextAuthProvider from './_components/auth/NextAuthProvider'
import SystemThemeProvider from './_components/layout/SystemThemeProvider'
import { Icon } from './_components/elements/Icon'
import { IconX } from '@tabler/icons-react'
import FlowProvider from './_components/layout/FlowProvider'
import 'reactflow/dist/style.css'
import 'react-toastify/dist/ReactToastify.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata = {
  title: 'VisuPlan',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerAuthSession()
  const isAuthenticated = !!session?.user

  return (
    <html lang="en" className="h-full" style={{ overflowY: 'auto' }}>
      <SystemThemeProvider>
        <body
          className={`h-full font-sans ${inter.variable} bg-background-secondary-default text-content-primary`}
        >
          <NextAuthProvider>
            <TRPCReactProvider cookies={cookies().toString()}>
              <FlowProvider>
                {/* @see https://fkhadra.github.io/react-toastify/introduction/ for documentation */}
                <ToastContainer
                  className="text-sm"
                  position="bottom-left"
                  theme="colored"
                  closeButton={
                    <div>
                      <Icon size="sm">
                        <IconX />
                      </Icon>
                    </div>
                  }
                  autoClose={5000}
                  newestOnTop={false}
                  rtl={false}
                  hideProgressBar
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  closeOnClick
                />
                {isAuthenticated ? (
                  <DefaultLayout>{children}</DefaultLayout>
                ) : (
                  <UnauthenticatedLayout>{children}</UnauthenticatedLayout>
                )}
              </FlowProvider>
            </TRPCReactProvider>
          </NextAuthProvider>
        </body>
      </SystemThemeProvider>
    </html>
  )
}
