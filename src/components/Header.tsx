import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    
    // Initial header animation
    gsap.fromTo('.header-nav', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5 }
    )
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false) // Close mobile menu when navigating
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' 
        : 'bg-transparent'
    }`}>
      <nav className="header-nav container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="/images/webdev_company_logo.jpg" 
            alt="Webdev Technologies Limited" 
            className="h-10 md:h-12 w-auto"
          />
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Button 
            variant="ghost"
            onClick={() => scrollToSection('about')}
            className="text-white/80 hover:text-white transition-colors duration-300 hover:bg-white/10"
          >
            About
          </Button>
          <Button 
            variant="ghost"
            onClick={() => scrollToSection('services')}
            className="text-white/80 hover:text-white transition-colors duration-300 hover:bg-white/10"
          >
            Services
          </Button>
          <Button 
            variant="ghost"
            onClick={() => scrollToSection('clients')}
            className="text-white/80 hover:text-white transition-colors duration-300 hover:bg-white/10"
          >
            Clients
          </Button>
          <Button 
            variant="gradient"
            onClick={() => scrollToSection('contact')}
            className="hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300"
          >
            Contact Us
          </Button>
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <Button 
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="text-white/80 hover:text-white transition-colors hover:bg-white/10"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>
      </nav>
      
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10">
          <div className="container mx-auto px-4 py-6 space-y-4">
            <Button 
              variant="ghost"
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-white/80 hover:text-white transition-colors duration-300 justify-start hover:bg-white/5"
            >
              About
            </Button>
            <Button 
              variant="ghost"
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-white/80 hover:text-white transition-colors duration-300 justify-start hover:bg-white/5"
            >
              Services
            </Button>
            <Button 
              variant="ghost"
              onClick={() => scrollToSection('clients')}
              className="block w-full text-left text-white/80 hover:text-white transition-colors duration-300 justify-start hover:bg-white/5"
            >
              Clients
            </Button>
            <Button 
              variant="gradient"
              onClick={() => scrollToSection('contact')}
              className="w-full hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 mt-4"
            >
              Contact Us
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header