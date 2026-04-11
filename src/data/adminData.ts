import { Booking, RevenueDataPoint, VehiclePerformance } from '@/types/admin'

export const mockBookings: Booking[] = [
  {
    id: 'BK-2024-001',
    vehicleId: '1',
    vehicleName: 'Mercedes-Benz S-Class',
    customerName: 'James Anderson',
    customerEmail: 'james.anderson@example.com',
    customerPhone: '+1 555-0123',
    pickupDate: '2024-01-15',
    dropoffDate: '2024-01-20',
    pickupLocation: 'Dubai International Airport',
    dropoffLocation: 'Dubai International Airport',
    totalAmount: 1750,
    status: 'confirmed',
    addOns: {
      insurance: true,
      gps: true,
      childSeat: false,
      additionalDriver: false
    },
    createdAt: '2024-01-10T10:30:00Z'
  },
  {
    id: 'BK-2024-002',
    vehicleId: '3',
    vehicleName: 'Tesla Model S',
    customerName: 'Sarah Mitchell',
    customerEmail: 'sarah.mitchell@example.com',
    customerPhone: '+1 555-0124',
    pickupDate: '2024-01-16',
    dropoffDate: '2024-01-23',
    pickupLocation: 'Downtown Dubai',
    dropoffLocation: 'Abu Dhabi Marina',
    totalAmount: 2240,
    status: 'active',
    addOns: {
      insurance: true,
      gps: false,
      childSeat: false,
      additionalDriver: true
    },
    createdAt: '2024-01-12T14:20:00Z'
  },
  {
    id: 'BK-2024-003',
    vehicleId: '4',
    vehicleName: 'Porsche Cayenne',
    customerName: 'Michael Chen',
    customerEmail: 'michael.chen@example.com',
    customerPhone: '+1 555-0125',
    pickupDate: '2024-01-18',
    dropoffDate: '2024-01-25',
    pickupLocation: 'Dubai Mall',
    dropoffLocation: 'Dubai Mall',
    totalAmount: 2380,
    status: 'pending',
    addOns: {
      insurance: true,
      gps: true,
      childSeat: true,
      additionalDriver: false
    },
    createdAt: '2024-01-14T09:15:00Z'
  },
  {
    id: 'BK-2024-004',
    vehicleId: '6',
    vehicleName: 'Range Rover Sport',
    customerName: 'Emma Thompson',
    customerEmail: 'emma.thompson@example.com',
    customerPhone: '+1 555-0126',
    pickupDate: '2024-01-12',
    dropoffDate: '2024-01-14',
    pickupLocation: 'Burj Khalifa',
    dropoffLocation: 'Dubai International Airport',
    totalAmount: 780,
    status: 'completed',
    addOns: {
      insurance: false,
      gps: true,
      childSeat: false,
      additionalDriver: false
    },
    createdAt: '2024-01-08T16:45:00Z'
  },
  {
    id: 'BK-2024-005',
    vehicleId: '2',
    vehicleName: 'BMW 7 Series',
    customerName: 'David Williams',
    customerEmail: 'david.williams@example.com',
    customerPhone: '+1 555-0127',
    pickupDate: '2024-01-20',
    dropoffDate: '2024-01-27',
    pickupLocation: 'Palm Jumeirah',
    dropoffLocation: 'Dubai Marina',
    totalAmount: 2560,
    status: 'confirmed',
    addOns: {
      insurance: true,
      gps: true,
      childSeat: false,
      additionalDriver: true
    },
    createdAt: '2024-01-15T11:30:00Z'
  },
  {
    id: 'BK-2024-006',
    vehicleId: '7',
    vehicleName: 'BMW X5',
    customerName: 'Lisa Garcia',
    customerEmail: 'lisa.garcia@example.com',
    customerPhone: '+1 555-0128',
    pickupDate: '2024-01-10',
    dropoffDate: '2024-01-11',
    pickupLocation: 'Dubai International Airport',
    dropoffLocation: 'Dubai International Airport',
    totalAmount: 285,
    status: 'completed',
    addOns: {
      insurance: false,
      gps: false,
      childSeat: true,
      additionalDriver: false
    },
    createdAt: '2024-01-06T08:20:00Z'
  },
  {
    id: 'BK-2024-007',
    vehicleId: '9',
    vehicleName: 'Mercedes-Benz E-Class',
    customerName: 'Robert Johnson',
    customerEmail: 'robert.johnson@example.com',
    customerPhone: '+1 555-0129',
    pickupDate: '2024-01-22',
    dropoffDate: '2024-01-29',
    pickupLocation: 'Downtown Dubai',
    dropoffLocation: 'Downtown Dubai',
    totalAmount: 1820,
    status: 'pending',
    addOns: {
      insurance: true,
      gps: true,
      childSeat: false,
      additionalDriver: false
    },
    createdAt: '2024-01-17T13:10:00Z'
  },
  {
    id: 'BK-2024-008',
    vehicleId: '5',
    vehicleName: 'Audi A8',
    customerName: 'Jennifer Lee',
    customerEmail: 'jennifer.lee@example.com',
    customerPhone: '+1 555-0130',
    pickupDate: '2024-01-08',
    dropoffDate: '2024-01-12',
    pickupLocation: 'Dubai Marina',
    dropoffLocation: 'Abu Dhabi Marina',
    totalAmount: 1440,
    status: 'completed',
    addOns: {
      insurance: true,
      gps: false,
      childSeat: false,
      additionalDriver: true
    },
    createdAt: '2024-01-04T15:40:00Z'
  }
]

export const mockRevenueData: RevenueDataPoint[] = [
  { date: '2024-01-01', revenue: 4500, bookings: 12 },
  { date: '2024-01-02', revenue: 5200, bookings: 15 },
  { date: '2024-01-03', revenue: 4800, bookings: 13 },
  { date: '2024-01-04', revenue: 6100, bookings: 18 },
  { date: '2024-01-05', revenue: 5500, bookings: 16 },
  { date: '2024-01-06', revenue: 7200, bookings: 21 },
  { date: '2024-01-07', revenue: 8100, bookings: 24 },
  { date: '2024-01-08', revenue: 6800, bookings: 19 },
  { date: '2024-01-09', revenue: 7500, bookings: 22 },
  { date: '2024-01-10', revenue: 8900, bookings: 26 },
  { date: '2024-01-11', revenue: 9200, bookings: 28 },
  { date: '2024-01-12', revenue: 7800, bookings: 23 },
  { date: '2024-01-13', revenue: 8500, bookings: 25 },
  { date: '2024-01-14', revenue: 9800, bookings: 29 },
  { date: '2024-01-15', revenue: 10200, bookings: 31 }
]

export const mockVehiclePerformance: VehiclePerformance[] = [
  {
    vehicleId: '1',
    vehicleName: 'Mercedes-Benz S-Class',
    bookings: 47,
    revenue: 16450,
    utilization: 92,
    rating: 4.9
  },
  {
    vehicleId: '3',
    vehicleName: 'Tesla Model S',
    bookings: 52,
    revenue: 14560,
    utilization: 88,
    rating: 4.9
  },
  {
    vehicleId: '4',
    vehicleName: 'Porsche Cayenne',
    bookings: 41,
    revenue: 11890,
    utilization: 85,
    rating: 4.8
  },
  {
    vehicleId: '6',
    vehicleName: 'Range Rover Sport',
    bookings: 38,
    revenue: 12920,
    utilization: 81,
    rating: 4.8
  },
  {
    vehicleId: '2',
    vehicleName: 'BMW 7 Series',
    bookings: 44,
    revenue: 14080,
    utilization: 86,
    rating: 4.8
  }
]
