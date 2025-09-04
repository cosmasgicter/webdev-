import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section animation on scroll
      gsap.fromTo(contentRef.current?.children,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-pink-600/10 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div ref={contentRef}>
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Webdev Technologies Limited
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mb-8" />
          </div>
          
          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                  Our Story
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  We are a Zambian-based IT company offering software development solutions with a global standard. 
                  We have been in existence since 2009 with a proven track record in delivering quality software solutions.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-4 text-purple-400">
                  Our Mission
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  As a dynamic force of innovation, we are dedicated to providing cutting-edge solutions that 
                  transcend traditional boundaries. At Webdev, we go beyond software development; we craft digital 
                  experiences that propel your business forward.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-4 text-orange-400">
                  Our Promise
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Partner with us to unlock the full potential of technology and witness your organization 
                  thrive in the digital era. Contact us today, and let's embark on a journey of innovation 
                  and success together!
                </p>
              </div>
            </div>
            
            {/* Right content - Stats and highlights */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <h3 className="text-3xl font-bold mb-8">Why Choose Us?</h3>
                
                {/* Stats cards */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-xl p-6 text-center border border-cyan-500/30">
                    <div className="text-4xl font-bold text-cyan-400 mb-2">Since</div>
                    <div className="text-sm text-gray-300">2009</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-xl p-6 text-center border border-purple-500/30">
                    <div className="text-4xl font-bold text-purple-400 mb-2">100+</div>
                    <div className="text-sm text-gray-300">Projects Delivered</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-xl p-6 text-center border border-orange-500/30">
                    <div className="text-4xl font-bold text-orange-400 mb-2">24/7</div>
                    <div className="text-sm text-gray-300">Support</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-500/20 to-cyan-600/20 rounded-xl p-6 text-center border border-green-500/30">
                    <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
                    <div className="text-sm text-gray-300">Quality Assured</div>
                  </div>
                </div>
                
                {/* Call to action */}
                <div className="text-center lg:text-left">
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/25"
                  >
                    Unleash Your Online Potential
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About