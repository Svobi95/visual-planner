'use client'

import { type PropsWithChildren } from 'react'
import { useSession } from 'next-auth/react'

/*
  Add the requireAuth property to the page component 
  to protect the page from unauthenticated users

  e.g.:
  `Detail.requireAuth = true`
  `export default Detail`
 */

export const AuthGuard = ({ children }: PropsWithChildren) => {
  /**
   * `required: true` redirects unauthenticated user to default signin page (specified in `src/server/auth.ts`)
   *
   * @see https://next-auth.js.org/getting-started/client#require-session
   */
  const session = useSession({
    required: true,
  })

  console.log(session)
  if (session.status === 'loading') {
    return <div>Loading app...</div>
  }
  // if we get here the user has to be 'authenticated' so it's safe to render children
  return <>{children}</>
}
