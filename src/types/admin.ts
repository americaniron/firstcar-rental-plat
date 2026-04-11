export interface Booking {
  id: string
  vehicleId: string
  vehicleName: string
  customerName: string
  customerEmail: string
  customerPhone: string
  pickupDate: string
  dropoffDate: string
  pickupLocation: string
  dropoffLocation: string
  totalAmount: number
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled'
  addOns: {
    insurance: boolean
    gps: boolean
    childSeat: boolean
    additionalDriver: boolean
  }
  createdAt: string
}

export interface DashboardStats {
  totalRevenue: number
  totalBookings: number
  activeRentals: number
  fleetUtilization: number
  revenueChange: number
  bookingsChange: number
  activeChange: number
  utilizationChange: number
}

export interface RevenueDataPoint {
  date: string
  revenue: number
  bookings: number
}

export interface VehiclePerformance {
  vehicleId: string
  vehicleName: string
  bookings: number
  revenue: number
  utilization: number
  rating: number
}

export interface FleetVehicle {
  id: string
  name: string
  brand: string
  category: string
  price: number
  status: 'available' | 'rented' | 'maintenance' | 'reserved'
  currentBooking?: string
  nextAvailable?: string
  totalBookings: number
  totalRevenue: number
  rating: number
}
