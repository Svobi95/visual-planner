'use client'

import { signOut, useSession } from 'next-auth/react'
import Logo from '~/assets/icons/logo-small.svg'
import { Avatar } from '../catalyst/avatar'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '~/utils/common-utils'
import {
  HomeIcon,
  PuzzlePieceIcon,
  RectangleGroupIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/16/solid'
import Link from 'next/link'

interface MenuIcon {
  name: string
  url: string
  icon: React.ReactNode
}

const MENU_ICONS: MenuIcon[] = [
  {
    name: 'home',
    url: '/',
    icon: <HomeIcon />,
  },
  {
    name: 'templates',
    url: '/templates',
    icon: <PuzzlePieceIcon />,
  },
  {
    name: 'projects',
    url: '/projects',
    icon: <RectangleGroupIcon />,
  },
  {
    name: 'stations',
    url: '/stations',
    icon: <WrenchScrewdriverIcon />,
  },
]

const Navbar = () => {
  const session = useSession()
  const path = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
  }

  const getUserInitials = () => {
    const userName = session?.data?.user.name

    if (!userName) return 'U'

    const split = userName.split(' ')
    let result = ''

    for (const name of split) {
      if (name.length) {
        result += name[0]!.toUpperCase()
      }
    }

    return result
  }

  const isMenuIconActive = (name: string) => {
    switch (name) {
      case 'home':
        return path === '/'
      case 'templates':
        return path.startsWith('/templates')
      case 'stations':
        return path.startsWith('/stations')
      case 'projects':
        return path.startsWith('/projects')

      default:
        return false
    }
  }

  return (
    <>
      <div className="mx-auto bg-background-secondary-default px-4 ring-1 ring-white/5 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex h-6 flex-shrink-0 items-center">
            <div className="relative h-6 w-6">
              <Logo />
            </div>
            <span className="text-core-purple-default">Visu plan</span>
          </Link>
          <div className="flex items-center">
            <div className="ml-4 flex flex-shrink-0 items-center gap-4">
              <div className="flex flex-shrink-0 items-center gap-2">
                {MENU_ICONS.map((menuIcon) => (
                  <Link
                    href={menuIcon.url}
                    key={menuIcon.name}
                    className={cn(
                      'h-8 w-8 cursor-pointer rounded p-2',
                      isMenuIconActive(menuIcon.name)
                        ? 'bg-core-purple-light text-core-purple-dark dark:bg-core-purple-default dark:text-core-purple-dark'
                        : null,
                      'hover:bg-core-purple-default hover:text-white dark:hover:bg-core-purple-dark',
                    )}
                  >
                    {menuIcon.icon}
                  </Link>
                ))}
              </div>

              {/* Profile dropdown */}
              <Dropdown>
                <DropdownButton plain aria-label="More options">
                  <div>
                    <span className="sr-only">Open user menu</span>
                    <Avatar
                      className="size-8 rounded bg-core-purple-dark text-white"
                      initials={getUserInitials()}
                      square
                    />
                  </div>
                </DropdownButton>
                <DropdownMenu anchor="bottom start">
                  <DropdownItem>
                    <Link href="/profile">Profile</Link>
                  </DropdownItem>
                  <DropdownItem>
                    <Link href="/settings">Settings</Link>
                  </DropdownItem>
                  <DropdownItem onClick={handleSignOut}>Sign out</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
