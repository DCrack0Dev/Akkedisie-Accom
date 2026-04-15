import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Navigation } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Packages', path: '/packages' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-road-black/95 backdrop-blur-sm shadow-road py-2.5' : 'bg-road-black py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 md:gap-3 group">
            <div className="bg-road-yellow p-1.5 md:p-2 rounded-lg transition-transform group-hover:rotate-12">
              <Navigation className="w-5 h-5 md:w-6 md:h-6 text-road-black fill-road-black" />
            </div>
            <span className="text-lg md:text-xl font-black text-white tracking-tight uppercase italic">
              AKKEDISSIE<span className="text-road-yellow"> DRIVING</span>
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <div className="flex space-x-6 lg:space-x-8 text-[10px] lg:text-xs font-black uppercase tracking-widest">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className={`transition-colors border-b-2 ${
                    location.pathname === link.path 
                      ? 'text-road-yellow border-road-yellow' 
                      : 'text-white/70 border-transparent hover:text-road-yellow'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link to="/contact" className="px-5 py-2 bg-road-yellow text-road-black text-[10px] lg:text-xs font-black uppercase tracking-widest rounded hover:bg-white transition-all shadow-lg">
              Book Lesson
            </Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-road-black p-10 flex flex-col space-y-8 text-center text-white font-black uppercase tracking-widest text-sm border-t border-white/10 shadow-2xl">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              onClick={() => setIsMenuOpen(false)}
              className={location.pathname === link.path ? 'text-road-yellow' : ''}
            >
              {link.name}
            </Link>
          ))}
          <a href="https://wa.me/27821234567" className="py-4 bg-stop-red text-white rounded shadow-lg">WhatsApp Booking</a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
