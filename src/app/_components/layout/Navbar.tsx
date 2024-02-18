'use client'

import { Menu } from '@headlessui/react'
import {
  HomeIcon,
  PuzzlePieceIcon,
  RectangleGroupIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline'
import { signOut, useSession } from 'next-auth/react'
import Logo from '~/assets/icons/logo-small.svg'
import { Avatar } from '../catalyst/avatar'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'

const Navbar = () => {
  const session = useSession()

  const handleSignOut = async () => {
    await signOut()
  }

  const getUserInitials = () => {
    const userName = session?.data?.user.name

    if (!userName) return 'U'

    const split = userName.split(' ')
    let result = ''

    for (let i = 0; i < split.length; i++) {
      if (split[i]?.length) {
        result += split[i]![0]!.toUpperCase()
      }
    }

    return result
  }

  return (
    <>
      <div className="mx-auto bg-background-secondary-default px-4 ring-1 ring-white/5 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <div className="flex h-6 flex-shrink-0 items-center">
            <div className="relative h-6 w-6">
              <Logo />
            </div>
            <span className="text-core-purple-default">Visu plan</span>
          </div>
          <div className="flex items-center">
            <div className="ml-4 flex flex-shrink-0 items-center gap-4">
              <div className="flex flex-shrink-0 items-center">
                <div className="h-8 w-8 rounded bg-core-purple-light p-2 dark:bg-core-purple-default">
                  <HomeIcon />
                </div>
                <div className="h-8 w-8 rounded p-2">
                  <PuzzlePieceIcon />
                </div>
                <div className="h-8 w-8 rounded p-2">
                  <RectangleGroupIcon />
                </div>
                <div className="h-8 w-8 rounded p-2">
                  <WrenchScrewdriverIcon />
                </div>
              </div>

              {/* Profile dropdown */}
              <Dropdown>
                <DropdownButton plain aria-label="More options">
                  <div>
                    <Menu.Button className="relative flex">
                      <span className="sr-only">Open user menu</span>
                      <Avatar
                        className="size-8 rounded bg-core-purple-dark text-white"
                        initials={getUserInitials()}
                        square
                      />
                    </Menu.Button>
                  </div>
                </DropdownButton>
                <DropdownMenu anchor="bottom start">
                  <DropdownItem>Profile</DropdownItem>
                  <DropdownItem>Settings</DropdownItem>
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
