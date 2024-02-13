import '~/styles/globals.css'

import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'

import { TRPCReactProvider } from '~/trpc/react'
import DefaultLayout from './_components/layouttemp/DefaultLayout'
import UnauthenticatedLayout from './_components/layouttemp/UnauthenticatedLayout'
import { getServerAuthSession } from '~/server/auth'
import NextAuthProvider from './_components/authtemp/NextAuthProvider'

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
    <html lang="en" className="bg-gray-900 h-full">
      <body className={`h-full font-sans ${inter.variable}`}>
        <NextAuthProvider>
          <TRPCReactProvider cookies={cookies().toString()}>
            {isAuthenticated ? (
              <DefaultLayout>{children}</DefaultLayout>
            ) : (
              <UnauthenticatedLayout>{children}</UnauthenticatedLayout>
            )}
          </TRPCReactProvider>
        </NextAuthProvider>
      </body>
    </html>
  )
}
