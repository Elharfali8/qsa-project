
import Navbar from './Navbar'
import MobileNavbar from './MobileNavbar'

const Header = () => {
  return (
      <header className='h-20 bg-white w-full relative grid place-items-center shadow-lg border-b border-b-gray-400'>
          <Navbar />
          <MobileNavbar />
    </header>
  )
}

export default Header