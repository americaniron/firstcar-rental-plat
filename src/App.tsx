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

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [bookingFormData, setBookingFormData] = useState<BookingFormData | null>(null)
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [showCustomerPortal, setShowCustomerPortal] = useState(false)
  const [isOwner, setIsOwner] = useState(false)
  
  const fleetSectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: fleetSectionRef,
    offset: ["start end", "end start"]
  })

  const fleetTitleY = useTransform(scrollYProgress, [0, 1], ["0px", "-30px"])
  
  const [insurance, setInsurance] = useState(false)
  const [gps, setGps] = useState(false)
  const [childSeat, setChildSeat] = useState(false)
  const [additionalDriver, setAdditionalDriver] = useState(false)
  
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [licenseNumber, setLicenseNumber] = useState('')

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
    toast.success('Showing available vehicles for your dates')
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
    toast.success('Booking confirmed! Check your email for details.')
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

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'all') return vehicles
    return vehicles.filter(v => v.category === selectedCategory)
  }, [selectedCategory])

  const categories = [
    { value: 'all', label: 'All Vehicles', count: vehicles.length },
    { value: 'luxury', label: 'Luxury', count: vehicles.filter(v => v.category === 'luxury').length },
    { value: 'suv', label: 'SUV', count: vehicles.filter(v => v.category === 'suv').length },
    { value: 'electric', label: 'Electric', count: vehicles.filter(v => v.category === 'electric').length },
    { value: 'comfort', label: 'Comfort', count: vehicles.filter(v => v.category === 'comfort').length },
  ]

  if (showAdmin && isOwner) {
    return <AdminDashboard onBackToSite={() => setShowAdmin(false)} />
  }

  if (showCustomerPortal) {
    return <CustomerPortal onBack={() => setShowCustomerPortal(false)} />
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
                Our Premium Fleet
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover our collection of meticulously maintained luxury vehicles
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
              Complete Your Booking
            </DialogTitle>
            <DialogDescription>
              {selectedVehicle?.name} - ${selectedVehicle?.price}/day
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-4">Add-Ons</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="insurance"
                      checked={insurance}
                      onCheckedChange={(checked) => setInsurance(checked as boolean)}
                    />
                    <Label htmlFor="insurance" className="cursor-pointer">
                      <div className="font-medium">Premium Insurance</div>
                      <div className="text-sm text-muted-foreground">Full coverage protection</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$25/day</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="gps"
                      checked={gps}
                      onCheckedChange={(checked) => setGps(checked as boolean)}
                    />
                    <Label htmlFor="gps" className="cursor-pointer">
                      <div className="font-medium">GPS Navigation</div>
                      <div className="text-sm text-muted-foreground">Real-time navigation system</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$15/day</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="child-seat"
                      checked={childSeat}
                      onCheckedChange={(checked) => setChildSeat(checked as boolean)}
                    />
                    <Label htmlFor="child-seat" className="cursor-pointer">
                      <div className="font-medium">Child Seat</div>
                      <div className="text-sm text-muted-foreground">Safety certified</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$10/day</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="additional-driver"
                      checked={additionalDriver}
                      onCheckedChange={(checked) => setAdditionalDriver(checked as boolean)}
                    />
                    <Label htmlFor="additional-driver" className="cursor-pointer">
                      <div className="font-medium">Additional Driver</div>
                      <div className="text-sm text-muted-foreground">Add second driver</div>
                    </Label>
                  </div>
                  <span className="font-semibold">+$20/day</span>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold text-lg mb-4">Driver Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first-name">First Name</Label>
                  <Input
                    id="first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                  />
                </div>
                <div>
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input
                    id="last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="booking-email">Email</Label>
                  <Input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone-number">Phone</Label>
                  <Input
                    id="phone-number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="license">License Number</Label>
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
                <span>Base Rate</span>
                <span>${selectedVehicle?.price}/day</span>
              </div>
              {insurance && (
                <div className="flex justify-between text-sm">
                  <span>Insurance</span>
                  <span>+$25/day</span>
                </div>
              )}
              {gps && (
                <div className="flex justify-between text-sm">
                  <span>GPS</span>
                  <span>+$15/day</span>
                </div>
              )}
              {childSeat && (
                <div className="flex justify-between text-sm">
                  <span>Child Seat</span>
                  <span>+$10/day</span>
                </div>
              )}
              {additionalDriver && (
                <div className="flex justify-between text-sm">
                  <span>Additional Driver</span>
                  <span>+$20/day</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total per Day</span>
                <span className="text-primary">${calculateTotal()}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={handleBookingComplete}
            >
              <Check size={20} weight="bold" className="mr-2" />
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
