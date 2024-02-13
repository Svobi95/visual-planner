import { redirect } from 'next/navigation'
import { getServerAuthSession } from '~/server/auth'

// eslint-disable-next-line  @typescript-eslint/no-explicit-any
export default function withAuth(Component: any) {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  return async function WithAuth(props: any) {
    const session = await getServerAuthSession()

    if (!session?.user) {
      redirect('/auth/signIn')
    }

    if (!session) {
      return null
    }

    return <Component {...props} />
  }
}
