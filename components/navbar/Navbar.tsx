import { HomeIcon } from "@primer/octicons-react"
import Link from "next/link"
import { ActiveLink } from "@/components"

const navItems = [
  {path:'/about', text: 'About'},
  {path:'/pricing', text: 'Pricing'},
  {path:'/contact', text: 'Contact'},
]

export const Navbar = async () => {
  return (
    <nav className="bg-blue-800 bg-opacity-30 p-2 m-2 rounded flex justify-between text-white">
        <Link className="flex items-center" rel="stylesheet" href="/">
          <HomeIcon className="mr-2"/>
          <span>Home</span>
        </Link>

        <div className="flex flex-1"></div>

        {
          navItems.map( navItem => (
            <ActiveLink key={navItem.path} {...navItem}/>
          ))
        }
    </nav>
  )
}
