/* eslint-disable @next/next/no-img-element */
"use client"

import LoginForm from "@/components/forms/login-form"
import TabloidBadge from "@/app/(public)/svg/tabloid-badge"
import TabloidLogo from "@/app/(public)/svg/tabloid-logo"
import useMediaQuery from "@/hooks/use-media-query"
import { useTheme } from "next-themes"

export default function Login() {

  const isLargeScreen = useMediaQuery("(min-width: 1280px)")
  return (
    <div className="flex min-h-screen">

      <div className="xl:flex xl:w-4/2 relative items-center justify-center hidden">
        <img
          className="w-full h-full object-cover"
          src="https://d3h1nu1oevgs78.cloudfront.net/images/2022/03/unnamed-30-2.jpg"
          alt="Login Image"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/10 to-black opacity-80" />
      </div>

      <div className="xl:absolute xl:top-5 xl:left-5 flex-col justify-center top-10 left-30 absolute">
        <TabloidLogo
          color={isLargeScreen ? "white" : "black"}
          w={isLargeScreen ? 200 : 0}
          h={isLargeScreen ? 130 : 0}
        />
      </div>
    <div>

    </div>
      <div className="flex w-full flex-col items-center justify-center">

        <div className="w-full max-w-lg">
        <div className="flex justify-center mb-6 xl:hidden">
        <TabloidBadge />
        </div>
          <LoginForm />

          <div className="xl:flex w-full justify-end pt-[50px] pr-6 hidden">
            <TabloidBadge />
          </div>
        </div>
      </div>
    </div>
  )
}
