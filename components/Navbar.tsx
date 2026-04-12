import { navLinks } from '@/utils/constants'
import { Menu } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='w-full max-w-300 mx-auto px-4 lg:px-0'>
      <div className='flex items-center justify-between'>
        <Link href='/'>
          <Image
            alt='main logo'
            src='/assets/logo.png'
            width={80}
            height={80}
            className='w-24 '
          />
        </Link>
        <ul className='hidden lg:flex items-center gap-x-6'>
          {navLinks.map((item) => {
            const {id, title, path} = item
            return (
              <li key={id}>
                <a href={path} className=' capitalize text-lg font-medium transition ease-in-out hover:text-green-600 '>
                    {title}
                </a>
              </li>
            )
          })}
        </ul>

        <div className=' items-center justify-center hidden lg:flex'>
          <a href='/contact' className='capitalize bg-green-600 text-white px-8 py-2 rounded-xl font-medium text-lg transition hover:brightness-90'>
            contact
            </a>
        </div>

        {/* Nav Mobile */}
        <div className='lg:hidden flex items-center justify-center'>
          <button type='button' className='bg-green-100 shadow-md cursor-pointer hover:scale-105 transition ease-in-out rounded-xl p-1'>
            <Menu size={27} />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar