export interface CustomerProfile {
  id: string
  personalInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    dateOfBirth: string
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  driverLicense: {
    licenseNumber: string
    issuingState: string
    issuingCountry: string
    expirationDate: string
    class: string
  }
  preferences: {
    vehicleType: string[]
    transmission: 'automatic' | 'manual' | 'both'
    insuranceLevel: 'basic' | 'standard' | 'premium'
    communicationPreferences: {
      email: boolean
      sms: boolean
      phone: boolean
    }
  }
  paymentMethods: PaymentMethod[]
  bookingHistory: BookingHistory[]
  loyaltyProgram: {
    memberId: string
    tier: 'silver' | 'gold' | 'platinum' | 'diamond'
    points: number
    tierProgress: number
  }
}

export interface PaymentMethod {
  id: string
  type: 'credit' | 'debit'
  cardNumber: string
  cardholderName: string
  expirationDate: string
  billingAddress: string
  isDefault: boolean
}

export interface BookingHistory {
  id: string
  vehicleId: string
  vehicleName: string
  vehicleImage: string
  pickupDate: string
  dropoffDate: string
  pickupLocation: string
  dropoffLocation: string
  totalAmount: number
  status: 'completed' | 'active' | 'cancelled' | 'upcoming'
  addOns: string[]
}

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
  email: string
}