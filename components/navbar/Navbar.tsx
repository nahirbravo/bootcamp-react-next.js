import { HomeIcon } from '@primer/octicons-react'
import Link from 'next/link'
import { ActiveLink } from '../active-link/ActiveLink'


const navItems = [
  {path: '/about', text: 'About'},
  {path: '/pricing', text: 'Pricing'},
  {path: '/contact', text: 'Contact'},
]

export const Navbar = async() => {
  return (
<nav className="flex justify-between items-center p-2 m-2 rounded">
  <Link href={'/'} className='flex items-center gap-2'>
  <HomeIcon className='mr-2'/>
  <span>Home</span>
    </Link>
  <div className="flex gap-4">
   {
    navItems.map( navItem => (
      <ActiveLink key={navItem.path} {...navItem}/>
    ))
   }
  </div>
</nav>
  )
}
