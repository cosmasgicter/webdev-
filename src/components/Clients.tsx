import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const Clients = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const clientsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clients animation
      gsap.fromTo(clientsRef.current?.children,
        { y: 60, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: clientsRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )
      
      // Floating animation for client cards
      gsap.to(clientsRef.current?.children, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "power2.inOut"
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const clients = [
    {
      name: "First Quantum Minerals",
      description: "Major copper mining operation",
      industry: "Mining",
      logo: "/images/client_logo_first_quantum_1.jpg",
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-500/20 to-red-600/20",
      borderGradient: "from-orange-500/50 to-red-600/50"
    },
    {
      name: "Konkola Copper Mine",
      description: "Leading mining sector client",
      industry: "Mining",
      logo: "/images/client_logo_konkola.png",
      gradient: "from-cyan-500 to-blue-600",
      bgGradient: "from-cyan-500/20 to-blue-600/20",
      borderGradient: "from-cyan-500/50 to-blue-600/50"
    },
    {
      name: "Alfred H Knight",
      description: "International inspection and testing company",
      industry: "Testing & Inspection",
      logo: "/images/client_logo_ahk.png",
      gradient: "from-purple-500 to-pink-600",
      bgGradient: "from-purple-500/20 to-pink-600/20",
      borderGradient: "from-purple-500/50 to-pink-600/50"
    },
    {
      name: "First Quantum Minerals",
      description: "Comprehensive mining solutions partner",
      industry: "Mining Technology",
      logo: "/images/client_logo_first_quantum_2.jpg",
      gradient: "from-green-500 to-teal-600",
      bgGradient: "from-green-500/20 to-teal-600/20",
      borderGradient: "from-green-500/50 to-teal-600/50"
    }
  ]

  return (
    <section ref={sectionRef} id="clients" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_70%)]"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent mb-6">
            Our Trusted Clients
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Since 2009, we've built lasting partnerships with industry leaders across mining and technology sectors
          </p>
        </div>

        <div ref={clientsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className={`group relative p-6 rounded-2xl border bg-gradient-to-br ${client.bgGradient} border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
            >
              <div className="absolute inset-0 bg-black/80 rounded-2xl"></div>
              <div className="relative z-10 text-center">
                <div className="mb-4 flex justify-center">
                  <img 
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="w-20 h-20 object-contain rounded-lg bg-white/10 p-2"
                  />
                </div>
                
                <h3 className={`text-lg font-bold bg-gradient-to-r ${client.gradient} bg-clip-text text-transparent mb-2`}>
                  {client.name}
                </h3>
                
                <p className="text-white/60 text-sm mb-3">
                  {client.description}
                </p>
                
                <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${client.gradient} text-white`}>
                  {client.industry}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Affiliate Program Banner Section */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Partnership Opportunities</h3>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <img 
              src="/images/affiliate_program_banner_1.jpg"
              alt="Partnership Program"
              className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 max-w-sm"
            />
            <img 
              src="/images/affiliate_program_banner_2.jpg"
              alt="Partnership Opportunities"
              className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 max-w-sm"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Clients