import React from 'react'
import Navbar from './Navbar'
import MobileNavbar from './MobileNavbar'

const Header = () => {
  return (
      <header className='h-20 bg-gray-300 w-full'>
          <Navbar />
          <MobileNavbar />
    </header>
  )
}

export default Header