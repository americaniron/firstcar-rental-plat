import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { List, X, CarSimple, Phone, ChatCircle, GearSix } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface NavigationProps {
  onAdminClick?: () => void
}

export function Navigation({ onAdminClick }: NavigationProps = {}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isOwner, setIsOwner] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await window.spark.user()
        setIsOwner(user?.isOwner || false)
      } catch (error) {
        setIsOwner(false)
      }
    }
    checkUser()

    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { label: 'Fleet', href: '#fleet' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/95 backdrop-blur-xl shadow-lg border-b border-border' 
          : 'bg-white/10 backdrop-blur-sm border-b border-white/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-16' : 'h-20'
        }`}>
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <CarSimple size={24} weight="bold" className="text-white" />
            </div>
            <div>
              <h1 className={`font-['Outfit'] font-bold transition-all ${
                scrolled ? 'text-lg text-primary' : 'text-xl text-white'
              }`}>FirstCar</h1>
              <p className={`text-[10px] font-medium tracking-wider uppercase transition-all ${
                scrolled ? 'text-muted-foreground' : 'text-white/80'
              }`}>Premium Rentals</p>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                whileHover={{ y: -2 }}
                className={`text-sm font-medium transition-colors relative group ${
                  scrolled ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300`} />
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isOwner && onAdminClick && (
              <Button variant="ghost" size="sm" onClick={onAdminClick}>
                <GearSix size={18} weight="bold" />
                <span className="ml-2">Admin</span>
              </Button>
            )}
            <Button variant="ghost" size="sm">
              <Phone size={18} weight="bold" />
              <span className="ml-2">+1 234 567 890</span>
            </Button>
            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <ChatCircle size={18} weight="bold" />
              <span className="ml-2">Live Chat</span>
            </Button>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <List size={24} weight="bold" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <CarSimple size={20} weight="bold" className="text-white" />
                  </div>
                  <span className="font-['Outfit'] text-lg font-bold text-primary">FirstCar</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                  <X size={20} />
                </Button>
              </div>
              
              <div className="flex flex-col gap-4">
                {menuItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 border-t flex flex-col gap-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Phone size={18} weight="bold" />
                    <span className="ml-2">+1 234 567 890</span>
                  </Button>
                  <Button className="w-full justify-start bg-accent hover:bg-accent/90 text-accent-foreground">
                    <ChatCircle size={18} weight="bold" />
                    <span className="ml-2">Live Chat</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  )
}
