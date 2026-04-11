export interface Vehicle {
  id: string
  name: string
  brand: string
  category: 'economy' | 'comfort' | 'luxury' | 'suv' | 'electric' | 'sports'
  image: string
  images: string[]
  price: number
  features: string[]
  specs: {
    transmission: 'automatic' | 'manual'
    fuel: 'petrol' | 'diesel' | 'electric' | 'hybrid'
    seats: number
    luggage: number
    doors: number
    engine: string
    mileage: string
  }
  available: boolean
  rating: number
  reviews: number
  premium?: boolean
}

export interface BookingFormData {
  pickupLocation: string
  dropoffLocation: string
  pickupDate: Date | undefined
  dropoffDate: Date | undefined
  pickupTime: string
  dropoffTime: string
  vehicleCategory?: string
}

export interface BookingDetails extends BookingFormData {
  vehicleId: string
  addOns: {
    insurance: boolean
    gps: boolean
    childSeat: boolean
    additionalDriver: boolean
  }
  driverDetails?: {
    firstName: string
    lastName: string
    email: string
    phone: string
    licenseNumber: string
  }
  totalPrice: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  content: string
  rating: number
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  featured?: boolean
}
