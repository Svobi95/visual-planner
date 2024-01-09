import { hash } from 'argon2'
import { NextResponse } from 'next/server'
import { db } from '~/server/db'

const DEFAULT_USER = {
  name: 'John Doe',
  email: 'John@Doe.com',
  password: await hash('johnDoe123'),
  emailVerified: new Date(),
}

async function handler() {
  try {
    const user = await db.user.findFirst({
      where: { email: DEFAULT_USER.email },
    })

    if (user) {
      return NextResponse.json(
        { message: 'User already exists' },
        {
          status: 400,
        },
      )
    }

    await db.user.create({
      data: DEFAULT_USER,
    })
  } catch {
    return NextResponse.json(
      { error: 'User seed failed' },
      {
        status: 500,
      },
    )
  }

  return NextResponse.json(
    { message: 'Success' },
    {
      status: 200,
    },
  )
}

export { handler as GET, handler as POST }
