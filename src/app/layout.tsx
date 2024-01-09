import '~/styles/globals.css'

import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'

import { TRPCReactProvider } from '~/trpc/react'
import DefaultLayout from './_components/Layout/root-layout'
import { getServerAuthSession } from '~/server/auth'
import NextAuthProvider from './_components/Auth/NextAuthProvider'
import { AuthGuard } from './_components/Auth/AuthGuard'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerAuthSession()

  return (
    <html lang="en" className="h-full bg-gray-900">
      <body className={`h-full font-sans ${inter.variable}`}>
        <NextAuthProvider>
          <TRPCReactProvider cookies={cookies().toString()}>
            <AuthGuard>
              <DefaultLayout>{children}</DefaultLayout>
            </AuthGuard>
          </TRPCReactProvider>
        </NextAuthProvider>
      </body>
    </html>
  )
}
