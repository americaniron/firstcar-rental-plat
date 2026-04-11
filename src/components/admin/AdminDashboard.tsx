import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { StatsCard } from './StatsCard'
import { RevenueChart } from './RevenueChart'
import { BookingsTable } from './BookingsTable'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DashboardStats, Booking } from '@/types/admin'
import { mockBookings, mockRevenueData, mockVehiclePerformance } from '@/data/adminData'
import { vehicles } from '@/data/vehicles'
import { 
  CurrencyDollar, 
  CalendarCheck, 
  Car, 
  ChartLine,
  Plus,
  ArrowLeft
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface AdminDashboardProps {
  onBackToSite: () => void
}

export function AdminDashboard({ onBackToSite }: AdminDashboardProps) {
  const [bookings, setBookings] = useKV<Booking[]>('admin-bookings', mockBookings)
  const [activeTab, setActiveTab] = useState('overview')

  const currentBookings = bookings || []

  const stats: DashboardStats = {
    totalRevenue: currentBookings.reduce((sum, b) => sum + b.totalAmount, 0),
    totalBookings: currentBookings.length,
    activeRentals: currentBookings.filter(b => b.status === 'active').length,
    fleetUtilization: Math.round((currentBookings.filter(b => b.status === 'active').length / vehicles.length) * 100),
    revenueChange: 12.5,
    bookingsChange: 8.3,
    activeChange: 15.2,
    utilizationChange: 6.8
  }

  const handleUpdateBookingStatus = (bookingId: string, status: Booking['status']) => {
    setBookings((currentBookings) => 
      (currentBookings || []).map(b => 
        b.id === bookingId ? { ...b, status } : b
      )
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={onBackToSite}
                  className="gap-2"
                >
                  <ArrowLeft size={16} />
                  Back to Site
                </Button>
              </div>
              <h1 className="font-['Outfit'] text-4xl font-bold mt-2">Fleet Management Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                Monitor your rental business performance and manage fleet operations
              </p>
            </div>
            <Badge variant="outline" className="px-4 py-2 text-sm">
              Admin Access
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            change={stats.revenueChange}
            icon={<CurrencyDollar size={24} weight="bold" />}
            index={0}
          />
          <StatsCard
            title="Total Bookings"
            value={stats.totalBookings}
            change={stats.bookingsChange}
            icon={<CalendarCheck size={24} weight="bold" />}
            index={1}
          />
          <StatsCard
            title="Active Rentals"
            value={stats.activeRentals}
            change={stats.activeChange}
            icon={<Car size={24} weight="bold" />}
            index={2}
          />
          <StatsCard
            title="Fleet Utilization"
            value={`${stats.fleetUtilization}%`}
            change={stats.utilizationChange}
            icon={<ChartLine size={24} weight="bold" />}
            index={3}
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="fleet">Fleet</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RevenueChart data={mockRevenueData} />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="font-['Outfit']">Top Performers</CardTitle>
                  <CardDescription>Best performing vehicles this month</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockVehiclePerformance.slice(0, 5).map((vehicle, index) => (
                    <motion.div
                      key={vehicle.vehicleId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="font-medium text-sm">{vehicle.vehicleName}</div>
                        <div className="text-xs text-muted-foreground">
                          {vehicle.bookings} bookings
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-accent">
                          ${vehicle.revenue.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {vehicle.utilization}% utilization
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-['Outfit']">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentBookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center gap-4 p-3 bg-muted/20 rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{booking.customerName}</div>
                          <div className="text-xs text-muted-foreground">{booking.vehicleName}</div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {booking.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-['Outfit']">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <Plus size={16} weight="bold" />
                    Add New Vehicle
                  </Button>
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <CalendarCheck size={16} weight="bold" />
                    Create Manual Booking
                  </Button>
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <ChartLine size={16} weight="bold" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="bookings">
            <BookingsTable 
              bookings={currentBookings} 
              onUpdateStatus={handleUpdateBookingStatus}
            />
          </TabsContent>

          <TabsContent value="fleet">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-['Outfit']">Fleet Management</CardTitle>
                    <CardDescription>Manage your vehicle inventory and availability</CardDescription>
                  </div>
                  <Button className="gap-2">
                    <Plus size={16} weight="bold" />
                    Add Vehicle
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vehicles.map((vehicle, index) => {
                    const vehicleBookings = currentBookings.filter(b => 
                      b.vehicleId === vehicle.id && b.status === 'active'
                    )
                    const isRented = vehicleBookings.length > 0

                    return (
                      <motion.div
                        key={vehicle.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className={isRented ? 'border-yellow-500/50' : ''}>
                          <CardContent className="p-4">
                            <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                              <img 
                                src={vehicle.image} 
                                alt={vehicle.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-semibold">{vehicle.name}</h3>
                                  <p className="text-sm text-muted-foreground">{vehicle.brand}</p>
                                </div>
                                <Badge variant={isRented ? 'secondary' : 'default'}>
                                  {isRented ? 'Rented' : 'Available'}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Daily Rate</span>
                                <span className="font-semibold">${vehicle.price}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Category</span>
                                <span className="font-medium capitalize">{vehicle.category}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
