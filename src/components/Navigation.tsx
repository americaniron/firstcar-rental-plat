import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { List, X, Phone, ChatCircle, GearSix, UserCircle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { LanguageSwitcher } from './LanguageSwitcher'

interface NavigationProps {
  onAdminClick?: () => void
  onCustomerPortalClick?: () => void
}

export function Navigation({ onAdminClick, onCustomerPortalClick }: NavigationProps = {}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isOwner, setIsOwner] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLanguage()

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
    { label: t.nav.fleet, href: '#fleet' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.locations, href: '#locations' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.contact, href: '#contact' },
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
            className="flex items-center gap-3 perspective-[1000px]"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img 
              src="https://firstcar-rental.com/logo.png" 
              alt="FirstCar Rental Logo" 
              className={`transition-all logo-3d ${scrolled ? 'h-16' : 'h-20'}`}
              style={{
                filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3)) drop-shadow(0 4px 8px rgba(255, 140, 0, 0.2))',
                transform: 'translateZ(20px) rotateY(-5deg)',
                transformStyle: 'preserve-3d'
              }}
            />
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
            <LanguageSwitcher />
            {onCustomerPortalClick && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onCustomerPortalClick}
                className={scrolled ? 'text-foreground' : 'text-white'}
              >
                <UserCircle size={18} weight="bold" />
                <span className="ml-2">{t.nav.customerPortal}</span>
              </Button>
            )}
            {isOwner && onAdminClick && (
              <Button variant="ghost" size="sm" onClick={onAdminClick}>
                <GearSix size={18} weight="bold" />
                <span className="ml-2">{t.nav.adminDashboard}</span>
              </Button>
            )}
            <Button variant="ghost" size="sm" className={scrolled ? 'text-foreground' : 'text-white'}>
              <Phone size={18} weight="bold" />
              <span className="ml-2">+2027556656</span>
            </Button>
            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <ChatCircle size={18} weight="bold" />
              <span className="ml-2">Live Chat</span>
            </Button>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm" className={scrolled ? 'text-foreground' : 'text-white'}>
                <List size={24} weight="bold" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex items-center justify-between mb-8">
                <img 
                  src="https://firstcar-rental.com/logo.png" 
                  alt="FirstCar Rental Logo" 
                  className="h-14 logo-3d"
                  style={{
                    filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3)) drop-shadow(0 4px 8px rgba(255, 140, 0, 0.2))',
                    transform: 'translateZ(20px) rotateY(-5deg)',
                    transformStyle: 'preserve-3d'
                  }}
                />
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                  <X size={20} />
                </Button>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="mb-3">
                  <LanguageSwitcher />
                </div>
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
                  {onCustomerPortalClick && (
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => {
                        onCustomerPortalClick()
                        setIsOpen(false)
                      }}
                    >
                      <UserCircle size={18} weight="bold" />
                      <span className="ml-2">{t.nav.customerPortal}</span>
                    </Button>
                  )}
                  <Button variant="outline" className="w-full justify-start">
                    <Phone size={18} weight="bold" />
                    <span className="ml-2">+2027556656</span>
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
