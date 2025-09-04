import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer animation
      gsap.fromTo(footerRef.current?.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse"
          }
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer 
      ref={footerRef}
      className="relative bg-gradient-to-t from-black via-gray-900 to-black py-12 md:py-16 border-t border-white/10"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-gradient-to-t from-cyan-500/5 to-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-t from-orange-500/5 to-pink-600/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company info */}
          <div className="lg:col-span-2">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 via-cyan-400 to-purple-600 bg-clip-text text-transparent mb-4">
              Webdev Technologies Limited
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed text-sm md:text-base">
              A dynamic force of innovation since 2009, providing cutting-edge solutions that transcend traditional boundaries 
              and propel businesses forward in the digital era.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3">
              <a 
                href="tel:+260960911672" 
                className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors text-sm md:text-base"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                +260 960 911672
              </a>
              <a 
                href="mailto:info@webdevzm.tech" 
                className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors text-sm md:text-base"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                info@webdevzm.tech
              </a>
              <div className="flex items-center gap-3 text-gray-300 text-sm md:text-base">
                <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                Zambia, Africa
              </div>
            </div>
          </div>
          
          {/* Services - Hidden on mobile, shown on tablet+ */}
          <div className="hidden md:block">
            <h4 className="text-lg font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-left text-sm md:text-base"
                >
                  Software Development
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-purple-400 transition-colors text-left text-sm md:text-base"
                >
                  Mobile App Development
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-orange-400 transition-colors text-left text-sm md:text-base"
                >
                  Website Design
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-pink-400 transition-colors text-left text-sm md:text-base"
                >
                  Premium Packages
                </button>
              </li>
            </ul>
          </div>
          
          {/* Quick Links - Hidden on mobile, shown on tablet+ */}
          <div className="hidden md:block">
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-left text-sm md:text-base"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('clients')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-purple-400 transition-colors text-left text-sm md:text-base"
                >
                  Our Clients
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-orange-400 transition-colors text-left text-sm md:text-base"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={(e) => {
                    e.preventDefault()
                    alert('Affiliate program coming soon!')
                  }}
                  className="text-gray-400 hover:text-pink-400 transition-colors text-left text-sm md:text-base"
                >
                  Affiliate Program
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom section */}
        <div className="border-t border-white/10 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-gray-400 text-xs md:text-sm text-center md:text-left order-2 md:order-1">
              © 2025 Webdev Technologies Limited. All rights reserved. | Established since 2009
            </div>
            
            {/* Back to top button */}
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 px-3 py-2 md:px-4 md:py-2 rounded-full border border-white/20 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 order-1 md:order-2"
            >
              <span className="text-xs md:text-sm text-gray-300 group-hover:text-white">Back to Top</span>
              <svg className="w-3 h-3 md:w-4 md:h-4 text-cyan-400 group-hover:-translate-y-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Additional branding */}
        <div className="text-center mt-6 md:mt-8">
          <div className="text-xs md:text-sm text-gray-500">
            Crafting digital experiences that propel businesses forward
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer