import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

export function Header() {
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
          >
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
              <span className="text-black font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-semibold">Team Intelligence</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Features
            </Link>
            <Link 
              to="/integrations" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Integrations
            </Link>
            <a 
              href="/#pricing" 
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault()
                const pricingSection = document.getElementById('pricing')
                if (pricingSection) {
                  pricingSection.scrollIntoView({ behavior: 'smooth' })
                } else {
                  navigate('/')
                  setTimeout(() => {
                    const section = document.getElementById('pricing')
                    section?.scrollIntoView({ behavior: 'smooth' })
                  }, 100)
                }
              }}
            >
              Pricing
            </a>
            <Link 
              to="/" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Documentation
            </Link>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-2 rounded-lg font-medium hover:bg-white/20 transition-colors"
            >
              Спробувати продукт
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
