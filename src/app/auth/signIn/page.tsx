'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { ChangeEvent, FormEvent, useLayoutEffect, useState } from 'react'
import { signIn } from 'next-auth/react'

export default function Example() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [isLoggingIn, setIsLogginIn] = useState(false)

  const session = useSession()
  const router = useRouter()

  useLayoutEffect(() => {
    if (session.data?.user && !isLoggingIn) {
      router.push('/')
      router.refresh()
    }
  }, [session.data?.user, isLoggingIn])

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    inputName: string,
  ) => {
    const value = event.target.value

    setFormData((prev) => ({
      ...prev,
      [inputName]: value,
    }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setIsLogginIn(true)

    try {
      const result = await signIn('credentials', {
        ...formData,
        redirect: false,
      })

      if (result?.ok) {
        return
      } else if (result?.status === 401) {
        alert('Špatné údaje')
      } else {
        alert('Neznama chyba')
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLogginIn(false)
    }
  }

  return (
    <>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            className="mx-auto h-10 w-auto"
            src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500"
            alt="Your Company"
          />
          <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
            Přihlašte se do svého účtu
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium leading-6 text-white"
              >
                Email
              </label>
              <div className="mt-2">
                <input
                  value={formData.email}
                  onChange={(event) => handleInputChange(event, 'email')}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Heslo
                </label>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    Zapomněli jste heslo?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  value={formData.password}
                  onChange={(event) => handleInputChange(event, 'password')}
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Přihlásit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
