import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { type User } from '@prisma/client'
import { getServerSession, type NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { type IUser } from 'nextauth'
import { env } from '~/env'
import { db } from '~/server/db'
import { sign } from 'jsonwebtoken'
import { verify } from 'argon2'
import { TRPCError } from '@trpc/server'

const tokenExpirationSeconds = Number(env.NEXTAUTH_TOKEN_EXPIRATION_SECONDS)
const recreateTokenAfterSeconds = Number(
  env.NEXTAUTH_RECREATE_TOKEN_AFTER_SECONDS,
)

/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(db),
  secret: env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: tokenExpirationSeconds,
  },
  pages: {
    signIn: '/auth/signIn',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, _req) {
        if (!credentials) {
          return null
        }
        const requestPassword = credentials.password
        const requestEmail = credentials.email

        const user = await db.user.findFirst({
          where: { email: requestEmail },
        })

        if (!user) {
          return null
        }

        // when I touch any user's properties, user's password is set to user variable, I have not any clue why..
        const userPasswordHash = user.password

        const isValidPassword = await verify(userPasswordHash, requestPassword)

        if (!isValidPassword) {
          return null
        }

        return createAuthUser(user)
      },
    }),
  ],
  callbacks: {
    /* This callback is called whenever a JSON Web Token is created (i.e. at sign in) or updated 
    (i.e whenever a session is accessed in the client). */
    jwt: async ({ token, user }) => {
      const now = Date.now()
      const elapsedSinceAccessTokenCreated =
        (now - token.accessTokenCreatedAt) / 1000
      if (elapsedSinceAccessTokenCreated > recreateTokenAfterSeconds) {
        const updatedUser = await db.user.findFirst({
          where: { email: token.email },
        })
        if (updatedUser == null) throw new TRPCError({ code: 'NOT_FOUND' })
        user = createAuthUser(updatedUser)
      }

      // This condition is fullfilled only on the new login
      if (user) {
        token = {
          ...token,
          id: user.id,
          accessToken: user.accessToken,
          accessTokenExpiresAt: user.accessTokenExpiresAt,
          accessTokenCreatedAt: user.accessTokenCreatedAt,
          accessTokenRefreshedAt: user.accessTokenRefreshedAt,
        }
      }

      // Refresh the access token
      token.accessTokenRefreshedAt = Date.now()
      token.accessToken = sign(
        { id: token.id, email: token.email },
        env.NEXTAUTH_SECRET,
        {
          expiresIn: tokenExpirationSeconds,
        },
      )

      // Update the expiry time.
      token.accessTokenExpiresAt = Date.now() + tokenExpirationSeconds // 24 hours from now

      return Promise.resolve(token)
    },
    // This callback is triggered just after `jwt` callback
    session: async ({ session, token }) => {
      session.user = token
      return Promise.resolve(session)
    },
  },
}

/**
 * Wrapper for `getServerSession` so that you don't need to import the `authOptions` in every file.
 *
 * @see https://next-auth.js.org/configuration/nextjs
 */
export const getServerAuthSession = () => getServerSession(authOptions)

function createAuthUser(user: User): IUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    accessToken: sign({ id: user.id, email: user.email }, env.NEXTAUTH_SECRET, {
      expiresIn: tokenExpirationSeconds,
    }),
    accessTokenCreatedAt: Date.now(),
    accessTokenRefreshedAt: Date.now(),
    accessTokenExpiresAt: Date.now() + tokenExpirationSeconds,
  }
}
