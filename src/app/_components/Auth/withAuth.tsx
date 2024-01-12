import { redirect } from 'next/navigation'
import { getServerAuthSession } from '~/server/auth'

export default function withAuth(Component: any) {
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
