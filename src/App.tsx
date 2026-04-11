import { useState, useMemo, useEffect, useRef } from 'react'
import { Toaster } from 'sonner'
import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { VehicleCard } from './components/VehicleCard'
import { ServicesSection } from './components/ServicesSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { LocationsMap } from './components/LocationsMap'
import { AdminDashboard } from './components/admin/AdminDashboard'
import { CustomerPortal } from './components/CustomerPortal'
import { vehicles } from './data/vehicles'
import { Vehicle, BookingFormData } from './types'
import { Button } from './components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog'
import { Checkbox } from './components/ui/checkbox'
import { Input } from './components/ui/input'
import { Label } from './components/ui/label'
import { Separator } from './components/ui/separator'
import { Badge } from './components/ui/badge'
import { Check, GearSix } from '@phosphor-icons/react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { toast } from 'sonner'
import { useLanguage } from './lib/i18n/LanguageContext'

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [bookingFormData, setBookingFormData] = useState<BookingFormData | null>(null)
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [showCustomerPortal, setShowCustomerPortal] = useState(false)
  const [isOwner, setIsOwner] = useState(false)
  
  const [insurance, setInsurance] = useState(false)
  const [gps, setGps] = useState(false)
  const [childSeat, setChildSeat] = useState(false)
  const [additionalDriver, setAdditionalDriver] = useState(false)
  
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [licenseNumber, setLicenseNumber] = useState('')
  
  const fleetSectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: fleetSectionRef,
    offset: ["start end", "end start"]
  })

  const fleetTitleY = useTransform(scrollYProgress, [0, 1], ["0px", "-30px"])
  
  const { t } = useLanguage()

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'all') return vehicles
    return vehicles.filter(v => v.category === selectedCategory)
  }, [selectedCategory])

  const categories = useMemo(() => [
    { value: 'all', label: t.fleet.allVehicles, count: vehicles.length },
    { value: 'luxury', label: t.fleet.luxury, count: vehicles.filter(v => v.category === 'luxury').length },
    { value: 'suv', label: t.fleet.suv, count: vehicles.filter(v => v.category === 'suv').length },
    { value: 'electric', label: t.fleet.electric, count: vehicles.filter(v => v.category === 'electric').length },
    { value: 'comfort', label: t.fleet.comfort, count: vehicles.filter(v => v.category === 'comfort').length },
  ], [t])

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
  }, [])

  const handleSearch = (data: BookingFormData) => {
    setBookingFormData(data)
    document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })
    toast.success(t.booking.showingVehicles)
  }

  const handleVehicleSelect = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle)
    setBookingDialogOpen(true)
  }

  const calculateTotal = () => {
    if (!selectedVehicle) return 0
    let total = selectedVehicle.price
    if (insurance) total += 25
    if (gps) total += 15
    if (childSeat) total += 10
    if (additionalDriver) total += 20
    return total
  }

  const handleBookingComplete = () => {
    toast.success(t.booking.bookingConfirmed)
    setBookingDialogOpen(false)
    setSelectedVehicle(null)
    setInsurance(false)
    setGps(false)
    setChildSeat(false)
    setAdditionalDriver(false)
    setFirstName('')
    setLastName('')
    setEmail('')
    setPhone('')
    setLicenseNumber('')
  }

  if (showAdmin && isOwner) {
    return (
      <div className="min-h-screen bg-background">
        <Toaster position="top-right" richColors />
        <AdminDashboard onBackToSite={() => setShowAdmin(false)} />
      </div>
    )
  }

  if (showCustomerPortal) {
    return (
      <div className="min-h-screen bg-background">
        <Toaster position="top-right" richColors />
        <CustomerPortal onBack={() => setShowCustomerPortal(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <Navigation 
        onAdminClick={() => setShowAdmin(true)} 
        onCustomerPortalClick={() => setShowCustomerPortal(true)}
      />
      
      <HeroSection onSearch={handleSearch} />

      <section ref={fleetSectionRef} id="fleet" className="py-24 bg-background relative overflow-hidden">
        <motion.div 
          className="absolute top-20 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl pointer-events-none"
          style={{ 
            y: useTransform(scrollYProgress, [0, 1], ["0px", "100px"]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 0])
          }}
        />
        <motion.div 
          className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none"
          style={{ 
            y: useTransform(scrollYProgress, [0, 1], ["0px", "-80px"]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 0])
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            style={{ y: fleetTitleY }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-foreground mb-4">
                {t.fleet.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t.fleet.subtitle}
              </p>
            </motion.div>
          </motion.div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.value}
                  value={cat.value}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <span>{cat.label}</span>
                  <Badge variant="secondary" className="ml-2">
                    {cat.count}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={selectedCategory} className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map((vehicle, index) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onSelect={handleVehicleSelect}
                    index={index}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <ServicesSection />
      <LocationsMap />
      <TestimonialsSection />
      <ContactSection />
      <Footer />

      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-['Outfit'] text-2xl">
              {t.booking.completeBooking}
            </DialogTitle>
            <DialogDescription>
              {selectedVehicle?.name} - ${selectedVehicle?.price}{t.fleet.perDay}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-4">{t.booking.addOns}</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="insurance"
                      checked={insurance}
                      onCheckedChange={(checked) => setInsurance(checked as boolean)}
                    />
                    <Label htmlFor="insurance" className="cursor-pointer">
                      <div className="font-medium">{t.booking.premiumInsurance}</div>
                      <div className="text-sm text-muted-foreground">{t.booking.fullCoverage}</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$25{t.fleet.perDay}</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="gps"
                      checked={gps}
                      onCheckedChange={(checked) => setGps(checked as boolean)}
                    />
                    <Label htmlFor="gps" className="cursor-pointer">
                      <div className="font-medium">{t.booking.gpsNavigation}</div>
                      <div className="text-sm text-muted-foreground">{t.booking.realTimeNav}</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$15{t.fleet.perDay}</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="child-seat"
                      checked={childSeat}
                      onCheckedChange={(checked) => setChildSeat(checked as boolean)}
                    />
                    <Label htmlFor="child-seat" className="cursor-pointer">
                      <div className="font-medium">{t.booking.childSeat}</div>
                      <div className="text-sm text-muted-foreground">{t.booking.safetyCertified}</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$10{t.fleet.perDay}</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="additional-driver"
                      checked={additionalDriver}
                      onCheckedChange={(checked) => setAdditionalDriver(checked as boolean)}
                    />
                    <Label htmlFor="additional-driver" className="cursor-pointer">
                      <div className="font-medium">{t.booking.additionalDriver}</div>
                      <div className="text-sm text-muted-foreground">{t.booking.addSecondDriver}</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$20{t.fleet.perDay}</span>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold text-lg mb-4">{t.booking.driverDetails}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first-name">{t.booking.firstName}</Label>
                  <Input
                    id="first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                  />
                </div>
                <div>
                  <Label htmlFor="last-name">{t.booking.lastName}</Label>
                  <Input
                    id="last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="booking-email">{t.booking.email}</Label>
                  <Input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone-number">{t.booking.phone}</Label>
                  <Input
                    id="phone-number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="license">{t.booking.licenseNumber}</Label>
                  <Input
                    id="license"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="DL123456789"
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span>{t.booking.baseRate}</span>
                <span>${selectedVehicle?.price}{t.fleet.perDay}</span>
              </div>
              {insurance && (
                <div className="flex justify-between text-sm">
                  <span>{t.booking.insurance}</span>
                  <span>+$25{t.fleet.perDay}</span>
                </div>
              )}
              {gps && (
                <div className="flex justify-between text-sm">
                  <span>{t.booking.gps}</span>
                  <span>+$15{t.fleet.perDay}</span>
                </div>
              )}
              {childSeat && (
                <div className="flex justify-between text-sm">
                  <span>{t.booking.childSeat}</span>
                  <span>+$10{t.fleet.perDay}</span>
                </div>
              )}
              {additionalDriver && (
                <div className="flex justify-between text-sm">
                  <span>{t.booking.additionalDriver}</span>
                  <span>+$20{t.fleet.perDay}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>{t.booking.total}</span>
                <span className="text-primary">${calculateTotal()}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={handleBookingComplete}
            >
              <Check size={20} weight="bold" className="mr-2" />
              {t.booking.confirmBooking}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
