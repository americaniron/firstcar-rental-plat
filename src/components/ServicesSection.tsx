import { Card } from '@/components/ui/card'
import { Airplane, Clock, Briefcase, User } from '@phosphor-icons/react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const orb1Y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const orb2Y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const services = [
    {
      icon: Airplane,
      title: 'Airport Transfer',
      description: 'Premium pickup and drop-off at all major airports with meet & greet service.',
      features: ['24/7 Availability', 'Flight Tracking', 'Meet & Greet']
    },
    {
      icon: Clock,
      title: 'Long-Term Rentals',
      description: 'Exclusive rates for weekly and monthly rentals with flexible terms.',
      features: ['Best Rates', 'Flexible Terms', 'Free Maintenance']
    },
    {
      icon: Briefcase,
      title: 'Corporate Accounts',
      description: 'Tailored solutions for businesses with dedicated account management.',
      features: ['Volume Discounts', 'Invoicing', 'Priority Support']
    },
    {
      icon: User,
      title: 'Chauffeur Service',
      description: 'Professional drivers for a luxurious, stress-free travel experience.',
      features: ['Professional Drivers', 'Local Knowledge', 'Luxury Experience']
    }
  ]

  return (
    <section ref={sectionRef} id="services" className="relative py-24 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden">
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <motion.div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          style={{ y: orb1Y }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          style={{ y: orb2Y }}
        />
      </motion.div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-foreground mb-4">
              Premium Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions designed for discerning travelers and corporate clients
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-accent/50 group">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon size={28} weight="bold" className="text-white" />
                </div>
                
                <h3 className="font-['Outfit'] text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-foreground/80 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
