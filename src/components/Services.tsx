import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import ParticlesBackground from '@/components/ParticlesBackground'
import { CheckCircle } from 'lucide-react'

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const heroImagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Services animation
      gsap.fromTo(servicesRef.current?.children,
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )
      
      // Hero images carousel animation
      gsap.fromTo(heroImagesRef.current?.children,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heroImagesRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const services = [
    {
      title: "Software Development",
      description: "Quality software development with global standards. Custom solutions for your business needs with a proven track record since 2009.",
      image: "/images/software_development_service_icon.jpg",
      gradient: "from-cyan-500 to-blue-600",
      borderGradient: "from-cyan-500/50 to-blue-600/50",
      features: ["Custom Software Solutions", "Global Quality Standards", "Proven Track Record", "Scalable Architecture"]
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android platforms.",
      image: "/images/mobile_app_development_service_icon.jpg", 
      gradient: "from-orange-500 to-red-600",
      borderGradient: "from-orange-500/50 to-red-600/50",
      features: ["iOS & Android Apps", "Cross-Platform Solutions", "User Experience Focus", "Performance Optimized"]
    },
    {
      title: "Website Development",
      description: "Modern, responsive websites and web applications built with cutting-edge technologies for optimal performance and user engagement.",
      image: "/images/website_development_service_icon.jpg",
      gradient: "from-purple-500 to-pink-600", 
      borderGradient: "from-purple-500/50 to-pink-600/50",
      features: ["Responsive Design", "Modern Technologies", "SEO Optimized", "High Performance"]
    }
  ]

  const heroImages = [
    "/images/hero_service_image_1.jpg",
    "/images/hero_service_image_2.jpg", 
    "/images/hero_service_image_3.jpg",
    "/images/hero_service_image_4.jpg",
    "/images/hero_service_image_5.jpg"
  ]

  return (
    <section ref={sectionRef} id="services" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_70%)]"></div>
      
      {/* Particles Background */}
      <ParticlesBackground 
        id="services-particles"
        className="absolute inset-0 z-0"
        particleCount={40}
        speed={0.4}
        opacity={0.2}
        size={{ min: 1, max: 3 }}
        colors={["#8B5CF6", "#00CED1", "#FF6B35"]}
        enableHover={true}
        enableClick={false}
        connections={false}
      />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-orange-500 via-cyan-400 to-purple-600 bg-clip-text text-transparent mb-6">
            Our Services
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Since 2009, we've been delivering cutting-edge digital solutions with global quality standards
          </p>
        </div>

        {/* Hero Images Showcase */}
        <div ref={heroImagesRef} className="mb-16 flex justify-center items-center space-x-2 sm:space-x-4 overflow-x-auto pb-4">
          {heroImages.map((image, index) => (
            <div key={index} className="flex-shrink-0">
              <img 
                src={image}
                alt={`Service showcase ${index + 1}`}
                className="w-48 h-32 sm:w-56 sm:h-36 md:w-64 md:h-40 object-contain rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 bg-white/5"
              />
            </div>
          ))}
        </div>

        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group relative border-white/10 bg-black/80 text-white hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl backdrop-blur-sm bg-gradient-to-br ${service.borderGradient} p-0`}
            >
              <CardHeader className="space-y-1">
                <div className="mb-4">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-16 h-16 object-contain mb-4 rounded-lg"
                  />
                  <CardTitle className={`bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                    {service.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-white/70">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white/60">
                      <CheckCircle className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services