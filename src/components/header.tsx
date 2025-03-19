'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '../context/auth-context'
import { Button } from './ui/button'
import TabloidLogo from './svg/tabloid-logo'
import useMediaQuery from '@/hooks/use-media-query'

const Header = () => {
  const { logout } = useAuth()
  const router = useRouter()
  const isLargeScreen = useMediaQuery('(min-width: 1280px)')

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="flex items-center justify-between p-2 pr-20 pl-20  bg-gray-800 text-white max-h-16">
      <TabloidLogo
          color={'white'}
          w={isLargeScreen ? '200' : '120'}
          h={isLargeScreen ? '130' : '90'}
        />
      <Button
        onClick={handleLogout}
        variant="outline"
        className="text-sm bg-color-none border-color-red hover:bg-red-500 hover:border-red-500 cursor-pointer"
      >
        Sair
      </Button>
    </header>
  )
}

export default Header
