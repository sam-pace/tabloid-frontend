"use client"

import Footer from "@/components/footer"
import RandomChef, { getRandomChef } from "@/components/randomize-chefs"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function NotFound() {
  const [chef, setChef] = useState<ReturnType<typeof getRandomChef> | null>(null)

  useEffect(() => {
    setChef(getRandomChef())
  }, [])


  return (
    <>
    <main className="xl:flex xl:justify-self-start flex flex-col items-center justify-center min-h-screen">
  <div className="xl:ml-40 xl:mt-60 mb-6 pt-6 xl:flex xl:items-start min-h-screen xl:min-w-xl min-w-md">
    <div className="flex flex-col xl:items-start xl:text-start text-center items-center justify-center xl:w-2/4">
      <h1 className="text-4xl font-bold mb-6 pt-20">Oops...</h1>
      <h2 className="text-2xl font-bold mb-6">Página não encontrada.</h2>
      <div className="mb-6 xl:hidden">
        {chef && <RandomChef chef={chef} />}
      </div>
      {chef && (
      <p className="mb-6">
        <strong>{chef?.name}</strong> encontrou <strong>{chef?.item}</strong>, mas não encontrou<br />a página que você está procurando.
      </p>
      )}
      <Button className="w-2/3 cursor-pointer" onClick={() => window.history.back()}>
        Voltar
      </Button>
    </div>
    <div className="xl:flex hidden">
      {chef && <RandomChef chef={chef} />}
    </div>
  </div>
</main>
  <Footer />
</>
  )
}
