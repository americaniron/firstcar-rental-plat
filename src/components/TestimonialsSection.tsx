import { Card } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Star } from '@phosphor-icons/react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const titleY = useTransform(scrollYProgress, [0, 1], ["0px", "-50px"])
  const statsY = useTransform(scrollYProgress, [0, 1], ["0px", "30px"])
  const testimonials = [
    {
      name: 'Ahmed Hassan',
      role: 'CEO, Cairo Tech Solutions',
      avatar: 'https://randomuser.me/api/portraits/men/52.jpg',
      content: 'Exceptional service from start to finish. The vehicle was immaculate and the booking process was seamless. FirstCar has become our go-to for all corporate travel in Cairo.',
      rating: 5
    },
    {
      name: 'Fatima El-Sayed',
      role: 'Marketing Director, Nile Ventures',
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
      content: 'Premium quality vehicles and outstanding customer support. The chauffeur service from Cairo Airport to Maadi exceeded all expectations. Highly recommend for business travel.',
      rating: 5
    },
    {
      name: 'Omar Khalil',
      role: 'Travel Influencer',
      avatar: 'https://randomuser.me/api/portraits/men/43.jpg',
      content: 'Rented a Mercedes S-Class for exploring Cairo and the pyramids. The car was perfect, and the entire process was incredibly smooth. Will definitely use again for my Egypt trips!',
      rating: 5
    },
    {
      name: 'Layla Mansour',
      role: 'Investment Banker, MENA Capital',
      avatar: 'https://randomuser.me/api/portraits/women/72.jpg',
      content: 'The level of professionalism and attention to detail is remarkable. Airport pickup at Cairo International was flawless, and the BMW 7-Series was pristine. Best rental experience in Egypt.',
      rating: 5
    }
  ]

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          style={{ y: titleY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-foreground mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See why discerning travelers choose FirstCar for their premium rental needs
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-accent/30">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-14 h-14 border-2 border-accent/20">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>

                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} weight="fill" className="text-amber-500" />
                    ))}
                  </div>
                </div>

                <p className="text-foreground/80 leading-relaxed">
                  {testimonial.content}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
          style={{ y: statsY }}
        >
          <div className="inline-flex items-center gap-8 p-6 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10">
            <div>
              <div className="font-['Outfit'] text-4xl font-bold text-primary">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <div className="font-['Outfit'] text-4xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <div className="font-['Outfit'] text-4xl font-bold text-primary">200+</div>
              <div className="text-sm text-muted-foreground">Premium Vehicles</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
