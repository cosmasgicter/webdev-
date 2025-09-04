import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { TextPlugin } from 'gsap/TextPlugin'
import { Button } from '@/components/ui/button'
import ParticlesBackground from '@/components/ParticlesBackground'

gsap.registerPlugin(TextPlugin)

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null)

  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section animation sequence
      const tl = gsap.timeline()
      
      // Animate title text
      tl.fromTo(titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" }
      )
      
      // Animate subtitle
      .fromTo(subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.5"
      )
      
      // Animate CTA buttons
      .fromTo(ctaRef.current?.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" },
        "-=0.3"
      )
      

      
      // Background gradient animation
      gsap.to(heroRef.current, {
        backgroundPosition: "200% center",
        duration: 20,
        repeat: -1,
        ease: "none"
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, 
          #FF6B35 0%, 
          #FF4444 15%, 
          #32CD32 30%, 
          #00CED1 45%, 
          #4169E1 60%, 
          #8B5CF6 75%, 
          #1E3A8A 90%, 
          #000000 100%
        )`,
        backgroundSize: "400% 400%"
      }}
    >
      {/* Particles Background */}
      <ParticlesBackground 
        id="hero-particles"
        className="absolute inset-0 z-0"
        particleCount={80}
        speed={0.3}
        opacity={0.3}
        size={{ min: 1, max: 4 }}
        colors={["#00CED1", "#8B5CF6", "#FF6B35", "#32CD32", "#FFD700"]}
        enableHover={true}
        enableClick={false}
        connections={true}
      />

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30 z-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-bl from-orange-500/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="text-center lg:text-left">

            
            <h1 
              ref={titleRef}
              className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              Quality Software,{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Mobile Apps &
              </span>{' '}
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-yellow-500 bg-clip-text text-transparent">
                Website Design
              </span>
            </h1>
            
            <p 
              ref={subtitleRef}
              className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl leading-relaxed"
            >
              We are a dynamic force of innovation, providing cutting-edge solutions that transcend traditional boundaries since 2009.
            </p>
            
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="gradient"
                size="xl"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
              >
                <span className="relative z-10">Get Started Today</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              
              <Button 
                variant="gradient-outline"
                size="xl"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Our Services
              </Button>
            </div>
          </div>
          
          {/* Right side - Visual elements */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              {/* Floating elements */}
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl opacity-80 animate-float" />
              <div className="absolute top-1/3 -left-8 w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full opacity-60 animate-float" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-10 right-1/3 w-12 h-12 bg-gradient-to-br from-green-400 to-cyan-500 rounded-xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />
              
              {/* Central device mockup area */}
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="text-center">
                  <div className="text-6xl font-bold text-white/90 mb-4">2009</div>
                  <div className="text-cyan-400 text-xl">Established</div>
                  <div className="mt-6 text-gray-300">Trusted by leading companies across Zambia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}

export default Hero