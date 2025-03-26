import Nina from "@/app/(public)/svg/little-chefs/nina"
import Joaquim from "@/app/(public)/svg/little-chefs/joaquim"
import Nerim from "@/app/(public)/svg/little-chefs/nerim"
import Lorenzo from "@/app/(public)/svg/little-chefs/lorenzo"

type Chefs = {
  name: string
  Component: React.FC
  item: string
}

const chefs = [
  { name: "Nina", Component: Nina, item: "café" },
  { name: "Joaquim", Component: Joaquim, item: "pão" },
  { name: "Nerim", Component: Nerim, item: "queijo" },
  { name: "Lorenzo", Component: Lorenzo, item: "talher" }
]

export function getRandomChef() {
  const randomIndex = Math.floor(Math.random() * chefs.length)
  return chefs[randomIndex]
}

export default function RandomChef({ chef }: { chef: Chefs }) {
  if (!chef || !chef.Component) return null

  const ChefImage = chef.Component
  return (
    <div className='flex flex-col justify-center relative'>
      <div className="xl:w-100 xl:h-100 flex flex-1 justify-center relative w-30 h-30" >
        <ChefImage />
      </div>
    </div>
  )
}
