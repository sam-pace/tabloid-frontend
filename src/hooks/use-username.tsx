import { useEffect, useState } from "react"
import { parseCookies } from "nookies"

export const UserName = () => {
  const [userName, setUserName] = useState<string | null>(null)

  useEffect(() => {
    const cookies = parseCookies()
    setUserName(cookies.name || null)
  }, [])

  return userName
}

