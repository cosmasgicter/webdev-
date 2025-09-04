import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ParticlesBackground from '@/components/ParticlesBackground'
import { Phone, Mail, MapPin } from 'lucide-react'

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Contact form animation
      gsap.fromTo(formRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      )
      
      // Contact info animation
      gsap.fromTo(infoRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
  }

  return (
    <section 
      id="contact"
      ref={sectionRef}
      className="relative py-24 bg-black"
    >
      {/* Particles Background */}
      <ParticlesBackground 
        id="contact-particles"
        className="absolute inset-0 z-0"
        particleCount={30}
        speed={0.2}
        opacity={0.3}
        size={{ min: 1, max: 2 }}
        colors={["#00CED1", "#8B5CF6", "#FF6B35", "#FFD700"]}
        enableHover={true}
        enableClick={false}
        connections={true}
      />

      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-orange-500/10 to-pink-600/10 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Let's Start Your{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Contact us today, and let's embark on a journey of innovation and success together!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto" />
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div ref={infoRef} className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-8">Get In Touch</h3>
              
              {/* Contact methods */}
              <div className="space-y-6">
                <Card className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border-white/10 hover:border-cyan-500/30 transition-all duration-300 text-white">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-white">Phone</div>
                      <a href="tel:+260960911672" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                        +260 960 911672
                      </a>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300 text-white">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-white">Email</div>
                      <a href="mailto:info@webdevzm.tech" className="text-purple-400 hover:text-purple-300 transition-colors">
                        info@webdevzm.tech
                      </a>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border-white/10 hover:border-orange-500/30 transition-all duration-300 text-white">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-white">Location</div>
                      <div className="text-orange-400">Zambia, Africa</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            {/* Business hours */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h4 className="text-xl font-bold mb-4 text-white">Business Hours</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-cyan-400">8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-cyan-400">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-500">Closed</span>
                </div>
              </div>
            </div>
            
            {/* Quick links */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h4 className="text-xl font-bold mb-4 text-white">Quick Links</h4>
              <div className="space-y-3">
                <a 
                  href="#" 
                  className="block text-gray-300 hover:text-cyan-400 transition-colors"
                  onClick={(e) => {
                    e.preventDefault()
                    alert('Affiliate program coming soon!')
                  }}
                >
                  Affiliate Program
                </a>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="block text-gray-300 hover:text-purple-400 transition-colors"
                >
                  Our Services
                </a>
                <a 
                  href="#about" 
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="block text-gray-300 hover:text-orange-400 transition-colors"
                >
                  About Us
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div ref={formRef}>
            <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border-white/10 text-white">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">
                  Send Us a{' '}
                  <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    Message
                  </span>
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold text-gray-300">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-black/50 border-white/20 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-cyan-500/20"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-300">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-black/50 border-white/20 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-semibold text-gray-300">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-black/50 border-white/20 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500/20"
                        placeholder="Your phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-semibold text-gray-300">
                        Service of Interest
                      </Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-md text-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      >
                        <option value="">Select a service</option>
                        <option value="software-development">Software Development</option>
                        <option value="mobile-app">Mobile App Development</option>
                        <option value="website-design">Website Design</option>
                        <option value="premium-package">Premium Website Package</option>
                        <option value="consultation">Consultation</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-semibold text-gray-300">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-black/50 border-white/20 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-cyan-500/20 resize-none"
                      placeholder="Tell us about your project requirements..."
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    variant="gradient"
                    size="lg"
                    className="w-full hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25"
                  >
                    Send Message
                  </Button>
                </form>
                
                <div className="text-center mt-6 text-sm text-gray-400">
                  We'll get back to you within 24 hours
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact