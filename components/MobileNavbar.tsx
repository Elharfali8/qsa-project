'use client'

import { navLinks } from '@/utils/constants'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const MobileNavbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Trigger */}
      <button
        onClick={() => setOpen(true)}
        className='lg:hidden absolute right-4 top-1/2 -translate-y-1/2 bg-green-100 p-3 rounded-xl shadow-md cursor-pointer'
      >
        <Menu size={28} />
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed lg:hidden inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed lg:hidden top-0 right-0 h-screen w-[85%] max-w-sm bg-white z-50 shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex items-center justify-between p-6 border-b'>
          <h2 className='text-xl font-semibold'>Menu</h2>

          <button
            onClick={() => setOpen(false)}
            className='p-2 rounded-lg hover:bg-gray-100 cursor-pointer'
          >
            <X size={28} />
          </button>
        </div>

        <nav className='p-6'>
          <ul className='flex flex-col gap-5'>
            {navLinks.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.path}
                  onClick={() => setOpen(false)}
                  className='block text-lg font-medium text-gray-800 hover:text-green-700 transition capitalize'
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href='/contact'
            onClick={() => setOpen(false)}
            className='mt-8 inline-flex w-full justify-center rounded-xl bg-green-700 px-6 py-3 text-white font-semibold hover:bg-green-800 transition'
          >
            Contact
          </Link>
        </nav>
      </aside>
    </>
  )
}

export default MobileNavbar