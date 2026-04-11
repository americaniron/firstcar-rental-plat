import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  User,
  IdentificationCard,
  CreditCard,
  Clock,
  Heart,
  Bell,
  Shield,
  Star,
  ArrowLeft,
  Plus,
  CarSimple,
  CalendarBlank,
  MapPin,
  Envelope,
  Phone as PhoneIcon,
  Lock,
  Eye,
  EyeSlash,
  CheckCircle,
  Trophy,
} from '@phosphor-icons/react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import type { CustomerProfile, PaymentMethod, BookingHistory } from '@/types/customer'

interface CustomerPortalProps {
  onBack: () => void
}

export function CustomerPortal({ onBack }: CustomerPortalProps) {
  const [profile, setProfile] = useKV<CustomerProfile | null>('customer-profile', null)
  const [showPassword, setShowPassword] = useState(false)
  const [isRegistering, setIsRegistering] = useState(!profile)

  const [regForm, setRegForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    licenseNumber: '',
    issuingState: '',
    issuingCountry: 'United States',
    expirationDate: '',
    licenseClass: 'C',
    agreeToTerms: false,
    subscribeNewsletter: false,
  })

  const mockBookingHistory: BookingHistory[] = [
    {
      id: 'BK001',
      vehicleId: '1',
      vehicleName: 'Mercedes-Benz S-Class',
      vehicleImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80',
      pickupDate: '2024-01-15',
      dropoffDate: '2024-01-20',
      pickupLocation: 'Cairo International Airport',
      dropoffLocation: 'Cairo International Airport',
      totalAmount: 1750,
      status: 'completed',
      addOns: ['Insurance', 'GPS'],
    },
    {
      id: 'BK002',
      vehicleId: '3',
      vehicleName: 'Tesla Model S',
      vehicleImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&q=80',
      pickupDate: '2024-02-01',
      dropoffDate: '2024-02-07',
      pickupLocation: 'Maadi Office',
      dropoffLocation: 'Downtown Cairo',
      totalAmount: 1960,
      status: 'completed',
      addOns: ['Insurance', 'Child Seat'],
    },
  ]

  const handleRegister = () => {
    if (!regForm.agreeToTerms) {
      toast.error('Please agree to the terms and conditions')
      return
    }

    if (regForm.password !== regForm.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    if (regForm.password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }

    const newProfile: CustomerProfile = {
      id: `CUST${Date.now()}`,
      personalInfo: {
        firstName: regForm.firstName,
        lastName: regForm.lastName,
        email: regForm.email,
        phone: regForm.phone,
        dateOfBirth: regForm.dateOfBirth,
        address: regForm.address,
        city: regForm.city,
        state: regForm.state,
        zipCode: regForm.zipCode,
        country: regForm.country,
      },
      driverLicense: {
        licenseNumber: regForm.licenseNumber,
        issuingState: regForm.issuingState,
        issuingCountry: regForm.issuingCountry,
        expirationDate: regForm.expirationDate,
        class: regForm.licenseClass,
      },
      preferences: {
        vehicleType: [],
        transmission: 'both',
        insuranceLevel: 'standard',
        communicationPreferences: {
          email: regForm.subscribeNewsletter,
          sms: false,
          phone: false,
        },
      },
      paymentMethods: [],
      bookingHistory: [],
      loyaltyProgram: {
        memberId: `LP${Date.now()}`,
        tier: 'silver',
        points: 0,
        tierProgress: 0,
      },
    }

    setProfile(newProfile)
    setIsRegistering(false)
    toast.success('Account created successfully! Welcome to FirstCar!')
  }

  const handleLogout = () => {
    setProfile(null)
    setIsRegistering(true)
    toast.success('Logged out successfully')
  }

  const updatePersonalInfo = (updates: Partial<CustomerProfile['personalInfo']>) => {
    if (!profile) return
    setProfile({
      ...profile,
      personalInfo: { ...profile.personalInfo, ...updates },
    })
    toast.success('Personal information updated')
  }

  const updatePreferences = (updates: Partial<CustomerProfile['preferences']>) => {
    if (!profile) return
    setProfile({
      ...profile,
      preferences: { ...profile.preferences, ...updates },
    })
    toast.success('Preferences updated')
  }

  const addPaymentMethod = (method: Omit<PaymentMethod, 'id'>) => {
    if (!profile) return
    const newMethod: PaymentMethod = {
      ...method,
      id: `PM${Date.now()}`,
    }
    setProfile({
      ...profile,
      paymentMethods: [...profile.paymentMethods, newMethod],
    })
    toast.success('Payment method added')
  }

  if (isRegistering) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6"
          >
            <ArrowLeft size={20} weight="bold" className="mr-2" />
            Back to Home
          </Button>

          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-accent p-8 text-white">
              <h1 className="font-['Outfit'] text-4xl font-bold mb-2">Create Your Account</h1>
              <p className="text-white/90">Join FirstCar Rewards and start earning points today</p>
            </div>

            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reg-first-name">First Name *</Label>
                    <Input
                      id="reg-first-name"
                      value={regForm.firstName}
                      onChange={(e) => setRegForm({ ...regForm, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-last-name">Last Name *</Label>
                    <Input
                      id="reg-last-name"
                      value={regForm.lastName}
                      onChange={(e) => setRegForm({ ...regForm, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reg-email">Email Address *</Label>
                    <Input
                      id="reg-email"
                      type="email"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-phone">Phone Number *</Label>
                    <Input
                      id="reg-phone"
                      type="tel"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="reg-dob">Date of Birth *</Label>
                  <Input
                    id="reg-dob"
                    type="date"
                    value={regForm.dateOfBirth}
                    onChange={(e) => setRegForm({ ...regForm, dateOfBirth: e.target.value })}
                    required
                  />
                </div>

                <Separator />

                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <MapPin size={20} weight="bold" className="text-accent" />
                  Address Information
                </h3>

                <div>
                  <Label htmlFor="reg-address">Street Address *</Label>
                  <Input
                    id="reg-address"
                    value={regForm.address}
                    onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="reg-city">City *</Label>
                    <Input
                      id="reg-city"
                      value={regForm.city}
                      onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-state">State *</Label>
                    <Input
                      id="reg-state"
                      value={regForm.state}
                      onChange={(e) => setRegForm({ ...regForm, state: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-zip">ZIP Code *</Label>
                    <Input
                      id="reg-zip"
                      value={regForm.zipCode}
                      onChange={(e) => setRegForm({ ...regForm, zipCode: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <Separator />

                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <IdentificationCard size={20} weight="bold" className="text-accent" />
                  Driver's License Information
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reg-license">License Number *</Label>
                    <Input
                      id="reg-license"
                      value={regForm.licenseNumber}
                      onChange={(e) => setRegForm({ ...regForm, licenseNumber: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-license-exp">Expiration Date *</Label>
                    <Input
                      id="reg-license-exp"
                      type="date"
                      value={regForm.expirationDate}
                      onChange={(e) => setRegForm({ ...regForm, expirationDate: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reg-license-state">Issuing State *</Label>
                    <Input
                      id="reg-license-state"
                      value={regForm.issuingState}
                      onChange={(e) => setRegForm({ ...regForm, issuingState: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-license-class">License Class</Label>
                    <Select
                      value={regForm.licenseClass}
                      onValueChange={(value) => setRegForm({ ...regForm, licenseClass: value })}
                    >
                      <SelectTrigger id="reg-license-class">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="C">Class C (Standard)</SelectItem>
                        <SelectItem value="B">Class B (Commercial)</SelectItem>
                        <SelectItem value="A">Class A (Heavy)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Lock size={20} weight="bold" className="text-accent" />
                  Account Security
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reg-password">Password *</Label>
                    <div className="relative">
                      <Input
                        id="reg-password"
                        type={showPassword ? 'text' : 'password'}
                        value={regForm.password}
                        onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Min. 8 characters with uppercase, lowercase & number
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="reg-confirm-password">Confirm Password *</Label>
                    <Input
                      id="reg-confirm-password"
                      type="password"
                      value={regForm.confirmPassword}
                      onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="reg-terms"
                      checked={regForm.agreeToTerms}
                      onCheckedChange={(checked) =>
                        setRegForm({ ...regForm, agreeToTerms: checked as boolean })
                      }
                    />
                    <Label htmlFor="reg-terms" className="cursor-pointer text-sm">
                      I agree to the <span className="text-accent">Terms & Conditions</span> and{' '}
                      <span className="text-accent">Privacy Policy</span> *
                    </Label>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="reg-newsletter"
                      checked={regForm.subscribeNewsletter}
                      onCheckedChange={(checked) =>
                        setRegForm({ ...regForm, subscribeNewsletter: checked as boolean })
                      }
                    />
                    <Label htmlFor="reg-newsletter" className="cursor-pointer text-sm">
                      Send me exclusive deals, offers, and FirstCar Rewards updates
                    </Label>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={handleRegister}
                >
                  <CheckCircle size={20} weight="bold" className="mr-2" />
                  Create My Account
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <button 
                    className="text-accent hover:underline"
                    onClick={() => {
                      toast.info('Login feature coming soon!')
                    }}
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (!profile) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={onBack}
          >
            <ArrowLeft size={20} weight="bold" className="mr-2" />
            Back to Home
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Card className="lg:col-span-1 h-fit">
            <CardHeader className="text-center pb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-primary mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                {profile.personalInfo.firstName[0]}
                {profile.personalInfo.lastName[0]}
              </div>
              <CardTitle>
                {profile.personalInfo.firstName} {profile.personalInfo.lastName}
              </CardTitle>
              <CardDescription className="flex items-center justify-center gap-2 mt-2">
                <Trophy size={16} weight="fill" className="text-accent" />
                <span className="capitalize">{profile.loyaltyProgram.tier} Member</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-accent/10 to-primary/10 p-4 rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Rewards Points</div>
                  <div className="text-2xl font-bold text-accent">{profile.loyaltyProgram.points}</div>
                  <div className="mt-2 bg-muted rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all"
                      style={{ width: `${profile.loyaltyProgram.tierProgress}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {100 - profile.loyaltyProgram.tierProgress}% to next tier
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="text-sm font-medium">Quick Stats</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Rentals</span>
                      <span className="font-semibold">{mockBookingHistory.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Member Since</span>
                      <span className="font-semibold">Jan 2024</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardContent className="p-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-6 mb-6">
                  <TabsTrigger value="overview">
                    <User size={18} weight="bold" className="mr-2" />
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="personal">
                    <IdentificationCard size={18} weight="bold" className="mr-2 hidden md:block" />
                    Personal
                  </TabsTrigger>
                  <TabsTrigger value="bookings">
                    <CarSimple size={18} weight="bold" className="mr-2 hidden md:block" />
                    Bookings
                  </TabsTrigger>
                  <TabsTrigger value="payments">
                    <CreditCard size={18} weight="bold" className="mr-2 hidden md:block" />
                    Payments
                  </TabsTrigger>
                  <TabsTrigger value="preferences">
                    <Heart size={18} weight="bold" className="mr-2 hidden md:block" />
                    Preferences
                  </TabsTrigger>
                  <TabsTrigger value="security">
                    <Shield size={18} weight="bold" className="mr-2 hidden md:block" />
                    Security
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Welcome back, {profile.personalInfo.firstName}!</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <Card>
                        <CardContent className="p-4 flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                            <CarSimple size={24} weight="bold" className="text-accent" />
                          </div>
                          <div>
                            <div className="text-2xl font-bold">{mockBookingHistory.length}</div>
                            <div className="text-sm text-muted-foreground">Total Rentals</div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4 flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Star size={24} weight="fill" className="text-primary" />
                          </div>
                          <div>
                            <div className="text-2xl font-bold">{profile.loyaltyProgram.points}</div>
                            <div className="text-sm text-muted-foreground">Reward Points</div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4 flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                            <Trophy size={24} weight="fill" className="text-green-500" />
                          </div>
                          <div>
                            <div className="text-2xl font-bold capitalize">{profile.loyaltyProgram.tier}</div>
                            <div className="text-sm text-muted-foreground">Member Tier</div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <h4 className="font-semibold mb-3">Recent Bookings</h4>
                    <div className="space-y-3">
                      {mockBookingHistory.slice(0, 3).map((booking) => (
                        <Card key={booking.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <img
                                src={booking.vehicleImage}
                                alt={booking.vehicleName}
                                className="w-20 h-20 object-cover rounded-lg"
                              />
                              <div className="flex-1">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h5 className="font-semibold">{booking.vehicleName}</h5>
                                    <p className="text-sm text-muted-foreground">
                                      {new Date(booking.pickupDate).toLocaleDateString()} -{' '}
                                      {new Date(booking.dropoffDate).toLocaleDateString()}
                                    </p>
                                  </div>
                                  <Badge variant={booking.status === 'completed' ? 'default' : 'secondary'}>
                                    {booking.status}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-4 mt-2 text-sm">
                                  <span className="flex items-center gap-1 text-muted-foreground">
                                    <MapPin size={14} weight="bold" />
                                    {booking.pickupLocation}
                                  </span>
                                  <span className="font-semibold text-accent">${booking.totalAmount}</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="personal" className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <Label>First Name</Label>
                        <Input
                          value={profile.personalInfo.firstName}
                          onChange={(e) => updatePersonalInfo({ firstName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Last Name</Label>
                        <Input
                          value={profile.personalInfo.lastName}
                          onChange={(e) => updatePersonalInfo({ lastName: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={profile.personalInfo.email}
                          onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Phone</Label>
                        <Input
                          type="tel"
                          value={profile.personalInfo.phone}
                          onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <Separator className="my-6" />

                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <MapPin size={20} weight="bold" className="text-accent" />
                      Address
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <Label>Street Address</Label>
                        <Input
                          value={profile.personalInfo.address}
                          onChange={(e) => updatePersonalInfo({ address: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label>City</Label>
                          <Input
                            value={profile.personalInfo.city}
                            onChange={(e) => updatePersonalInfo({ city: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>State</Label>
                          <Input
                            value={profile.personalInfo.state}
                            onChange={(e) => updatePersonalInfo({ state: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>ZIP Code</Label>
                          <Input
                            value={profile.personalInfo.zipCode}
                            onChange={(e) => updatePersonalInfo({ zipCode: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator className="my-6" />

                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <IdentificationCard size={20} weight="bold" className="text-accent" />
                      Driver's License
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>License Number</Label>
                        <Input value={profile.driverLicense.licenseNumber} disabled />
                      </div>
                      <div>
                        <Label>Expiration Date</Label>
                        <Input value={profile.driverLicense.expirationDate} disabled />
                      </div>
                      <div>
                        <Label>Issuing State</Label>
                        <Input value={profile.driverLicense.issuingState} disabled />
                      </div>
                      <div>
                        <Label>License Class</Label>
                        <Input value={profile.driverLicense.class} disabled />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      To update your driver's license information, please contact customer support.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="bookings" className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold">Booking History</h3>
                      <Button>
                        <Plus size={18} weight="bold" className="mr-2" />
                        New Booking
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {mockBookingHistory.map((booking) => (
                        <motion.div
                          key={booking.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <Card>
                            <CardContent className="p-6">
                              <div className="flex items-start gap-6">
                                <img
                                  src={booking.vehicleImage}
                                  alt={booking.vehicleName}
                                  className="w-32 h-32 object-cover rounded-lg"
                                />
                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-3">
                                    <div>
                                      <h4 className="font-semibold text-lg">{booking.vehicleName}</h4>
                                      <p className="text-sm text-muted-foreground">Booking #{booking.id}</p>
                                    </div>
                                    <Badge
                                      variant={
                                        booking.status === 'completed'
                                          ? 'default'
                                          : booking.status === 'active'
                                          ? 'destructive'
                                          : 'secondary'
                                      }
                                    >
                                      {booking.status}
                                    </Badge>
                                  </div>

                                  <div className="grid grid-cols-2 gap-4 mb-3">
                                    <div className="flex items-start gap-2">
                                      <CalendarBlank size={18} weight="bold" className="text-accent mt-0.5" />
                                      <div>
                                        <div className="text-sm font-medium">Pickup</div>
                                        <div className="text-sm text-muted-foreground">
                                          {new Date(booking.pickupDate).toLocaleDateString()}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="flex items-start gap-2">
                                      <CalendarBlank size={18} weight="bold" className="text-accent mt-0.5" />
                                      <div>
                                        <div className="text-sm font-medium">Dropoff</div>
                                        <div className="text-sm text-muted-foreground">
                                          {new Date(booking.dropoffDate).toLocaleDateString()}
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-4 mb-3">
                                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                      <MapPin size={16} weight="bold" />
                                      {booking.pickupLocation} → {booking.dropoffLocation}
                                    </span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <div className="flex gap-2">
                                      {booking.addOns.map((addon) => (
                                        <Badge key={addon} variant="outline">
                                          {addon}
                                        </Badge>
                                      ))}
                                    </div>
                                    <div className="text-right">
                                      <div className="text-sm text-muted-foreground">Total</div>
                                      <div className="text-2xl font-bold text-accent">${booking.totalAmount}</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="payments" className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold">Payment Methods</h3>
                      <Button>
                        <Plus size={18} weight="bold" className="mr-2" />
                        Add Card
                      </Button>
                    </div>

                    {profile.paymentMethods.length === 0 ? (
                      <Card>
                        <CardContent className="p-12 text-center">
                          <CreditCard size={48} weight="bold" className="mx-auto mb-4 text-muted-foreground" />
                          <p className="text-muted-foreground mb-4">No payment methods added yet</p>
                          <Button variant="outline">Add Your First Card</Button>
                        </CardContent>
                      </Card>
                    ) : (
                      <div className="space-y-3">
                        {profile.paymentMethods.map((method) => (
                          <Card key={method.id}>
                            <CardContent className="p-4 flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                  <CreditCard size={24} weight="bold" className="text-white" />
                                </div>
                                <div>
                                  <div className="font-semibold">•••• •••• •••• {method.cardNumber.slice(-4)}</div>
                                  <div className="text-sm text-muted-foreground">
                                    Expires {method.expirationDate}
                                  </div>
                                </div>
                              </div>
                              {method.isDefault && (
                                <Badge variant="default">Default</Badge>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="preferences" className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Rental Preferences</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <Label className="mb-3 block">Preferred Transmission</Label>
                        <Select
                          value={profile.preferences.transmission}
                          onValueChange={(value) =>
                            updatePreferences({ transmission: value as 'automatic' | 'manual' | 'both' })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="automatic">Automatic</SelectItem>
                            <SelectItem value="manual">Manual</SelectItem>
                            <SelectItem value="both">No Preference</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="mb-3 block">Insurance Coverage Level</Label>
                        <Select
                          value={profile.preferences.insuranceLevel}
                          onValueChange={(value) =>
                            updatePreferences({ insuranceLevel: value as 'basic' | 'standard' | 'premium' })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="basic">Basic Protection</SelectItem>
                            <SelectItem value="standard">Standard Coverage</SelectItem>
                            <SelectItem value="premium">Premium Full Coverage</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Separator />

                      <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2">
                          <Bell size={20} weight="bold" className="text-accent" />
                          Communication Preferences
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">Email Notifications</div>
                              <div className="text-sm text-muted-foreground">
                                Receive booking confirmations and updates
                              </div>
                            </div>
                            <Switch
                              checked={profile.preferences.communicationPreferences.email}
                              onCheckedChange={(checked) =>
                                updatePreferences({
                                  communicationPreferences: {
                                    ...profile.preferences.communicationPreferences,
                                    email: checked,
                                  },
                                })
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">SMS Notifications</div>
                              <div className="text-sm text-muted-foreground">
                                Get text updates for your rentals
                              </div>
                            </div>
                            <Switch
                              checked={profile.preferences.communicationPreferences.sms}
                              onCheckedChange={(checked) =>
                                updatePreferences({
                                  communicationPreferences: {
                                    ...profile.preferences.communicationPreferences,
                                    sms: checked,
                                  },
                                })
                              }
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">Phone Calls</div>
                              <div className="text-sm text-muted-foreground">
                                Important updates via phone
                              </div>
                            </div>
                            <Switch
                              checked={profile.preferences.communicationPreferences.phone}
                              onCheckedChange={(checked) =>
                                updatePreferences({
                                  communicationPreferences: {
                                    ...profile.preferences.communicationPreferences,
                                    phone: checked,
                                  },
                                })
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Security & Privacy</h3>
                    
                    <Card className="mb-6">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Lock size={20} weight="bold" className="text-accent" />
                          Change Password
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label>Current Password</Label>
                          <Input type="password" placeholder="Enter current password" />
                        </div>
                        <div>
                          <Label>New Password</Label>
                          <Input type="password" placeholder="Enter new password" />
                        </div>
                        <div>
                          <Label>Confirm New Password</Label>
                          <Input type="password" placeholder="Confirm new password" />
                        </div>
                        <Button>Update Password</Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Shield size={20} weight="bold" className="text-accent" />
                          Two-Factor Authentication
                        </CardTitle>
                        <CardDescription>
                          Add an extra layer of security to your account
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Enable 2FA</div>
                            <div className="text-sm text-muted-foreground">
                              Require verification code when signing in
                            </div>
                          </div>
                          <Switch />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
