"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "../context/auth-context"
import { Button } from "./ui/button"
import TabloidLogo from "../app/(public)/svg/tabloid-logo"
import { ToggleThemeButton } from "./toggle-theme-button"
import { LogOut } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"
import { Cross as Hamburger } from "hamburger-react"
import TabloidBadge from "@/app/(public)/svg/tabloid-badge"

const Header = () => {
  const { logout } = useAuth()
  const router = useRouter()
  const { theme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isMenuOpen])

  return (
    <header className="flex items-center justify-between p-2 lg:pr-20 lg:pl-20 pl-6 pr-6 border-b border-gray-300 dark:border-b dark:border-gray-700 max-h-16">
      <div className="sm:flex sm:items-center sm:gap-4 hidden">
        <TabloidLogo
          color={theme === "dark" ? "#D1D5DB" : "#1f2937"}
          w={200}
          h={130}
        />
      </div>
      <div className="flex items-center gap-4 sm:hidden">
        <TabloidBadge />
       </div>
      <div className="sm:hidden" onClick={() => { isMenuOpen ? setIsMenuOpen(false) : setIsMenuOpen(true) }}>
      <Hamburger toggled={isMenuOpen} toggle={setIsMenuOpen}/>
      </div>

      {isMenuOpen && (
        <div ref={ref} className="absolute top-16 left-0 w-full bg-gray-100 dark:bg-gray-900 p-4 pr-6 shadow-md z-10 sm:hidden">
          <div className=" font-bold flex flex-col items-end gap-4">
            <div className='flex flex-row-reverse gap-4 items-center'>
            <ToggleThemeButton />
            <p>Alterar tema</p>
            </div>
            <div className='flex flex-row-reverse gap-4 items-center'>
            <Button
              onClick={handleLogout}
              size="icon"
              variant="outline"
              className="text-sm bg-color-none border-color-red hover:bg-red-500 hover:border-red-500 cursor-pointer transition-colors duration-300 ease-in-out"
            >
              <LogOut />
            </Button>
            <p>Sair</p>
            </div>
          </div>
        </div>
      )}

      {/* Menu fixo para telas grandes */}
      <div className="hidden sm:flex items-center gap-4">
        <ToggleThemeButton />
        <Button
          onClick={handleLogout}
          size="icon"
          variant="outline"
          className="text-sm bg-color-none border-color-red hover:bg-red-500 hover:border-red-500 cursor-pointer transition-colors duration-300 ease-in-out"
        >
          <LogOut />
        </Button>
      </div>
    </header>
  )
}

export default Header
