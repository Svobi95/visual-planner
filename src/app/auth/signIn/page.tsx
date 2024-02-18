'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useLayoutEffect, useState } from 'react'
import { signIn } from 'next-auth/react'
import Logo from '~/assets/icons/logo-small.svg'
import Form from '~/app/_components/elements/form/Form'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '~/app/_components/catalyst/button'
import { InputControlled } from '~/app/_components/catalyst/input'

const formSchema = z.object({
  email: z.string().email(),
  password: z.string(),
})
type FormValues = z.infer<typeof formSchema>

export default function Example() {
  const [isLoggingIn, setIsLogginIn] = useState(false)
  const session = useSession()
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onChange',
  })

  useLayoutEffect(() => {
    if (session.data?.user && !isLoggingIn) {
      router.push('/')
      router.refresh()
    }
  }, [session.data?.user, isLoggingIn])

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    setIsLogginIn(true)

    try {
      const result = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      })

      if (!result?.ok) {
        alert('Invalid credentials')
      }
    } finally {
      setIsLogginIn(false)
    }
  }

  const {
    formState: { errors },
  } = form

  return (
    <>
      <div className="flex min-h-full flex-1 flex-col items-center justify-center">
        <div className="flex flex-col gap-12 rounded-2xl bg-background-primary-default p-14 md:w-[512px]">
          <div className="mx-auto h-20 w-20">
            <Logo />
          </div>
          <h2 className="text-center text-2xl font-bold leading-9 tracking-tight text-core-purple-dark">
            Log in to your account
          </h2>

          <Form hideActionButtons methods={form} onSubmit={onSubmit}>
            <InputControlled
              label="Email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email"
              error={errors.email?.message}
            />
            <InputControlled
              label="Password"
              name="password"
              autoComplete="password"
              placeholder="Password"
              error={errors.password?.message}
              type="password"
            />
            <Button
              type="submit"
              className="flex w-full justify-center"
              color="purple"
              loading={isLoggingIn}
            >
              Sign in
            </Button>
            <Button
              className="flex w-full justify-center"
              onClick={() =>
                onSubmit({
                  email: 'Admin@admin.com',
                  password: 'EMx@Z6yy@1760{1*',
                })
              }
              outline
              loading={isLoggingIn}
            >
              Test login as admin
            </Button>
          </Form>
        </div>
      </div>
    </>
  )
}
