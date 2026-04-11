import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Envelope } from '@phosphor-icons/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface Location {
  id: string
  name: string
  address: string
  city: string
  phone: string
  email: string
  hours: string
  coordinates: { lat: number; lng: number }
  type: 'office' | 'rental'
}

const locations: Location[] = [
  {
    id: '1',
    name: 'FirstCar Maadi Office',
    address: 'Maadi',
    city: 'Cairo, Egypt',
    phone: '+2027556656',
    email: 'info@firstcar-rental.com',
    hours: '24/7 - Open Always',
    coordinates: { lat: 29.9602, lng: 31.2569 },
    type: 'office'
  },
  {
    id: '2',
    name: 'Cairo International Airport',
    address: 'Cairo International Airport',
    city: 'Cairo, Egypt',
    phone: '+201116333555',
    email: 'airport@firstcar-rental.com',
    hours: '24/7 - Open Always',
    coordinates: { lat: 30.1127, lng: 31.4000 },
    type: 'rental'
  },
  {
    id: '3',
    name: 'Downtown Cairo Rental',
    address: 'Downtown Cairo',
    city: 'Cairo, Egypt',
    phone: '+2027556656',
    email: 'downtown@firstcar-rental.com',
    hours: '24/7 - Open Always',
    coordinates: { lat: 30.0444, lng: 31.2357 },
    type: 'rental'
  },
  {
    id: '4',
    name: 'Heliopolis Office',
    address: 'Heliopolis',
    city: 'Cairo, Egypt',
    phone: '+201116333555',
    email: 'heliopolis@firstcar-rental.com',
    hours: 'Daily: 8AM-10PM',
    coordinates: { lat: 30.0876, lng: 31.3421 },
    type: 'office'
  },
  {
    id: '5',
    name: 'Zamalek Rental Location',
    address: 'Zamalek',
    city: 'Cairo, Egypt',
    phone: '+2027556656',
    email: 'zamalek@firstcar-rental.com',
    hours: 'Daily: 7AM-11PM',
    coordinates: { lat: 30.0626, lng: 31.2197 },
    type: 'rental'
  },
]

export function LocationsMap() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(locations[0])
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 3959
    const dLat = (lat2 - lat1) * (Math.PI / 180)
    const dLng = (lng2 - lng1) * (Math.PI / 180)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  return (
    <section id="locations" className="py-24 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      <motion.div 
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Locations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find our offices and rental locations near you. We're here to serve you 24/7.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">All Locations</h3>
              <Button 
                variant="outline" 
                size="sm"
                onClick={getUserLocation}
              >
                <MapPin size={16} weight="bold" className="mr-2" />
                Find Nearest
              </Button>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {locations
                .sort((a, b) => {
                  if (!userLocation) return 0
                  const distA = calculateDistance(
                    userLocation.lat,
                    userLocation.lng,
                    a.coordinates.lat,
                    a.coordinates.lng
                  )
                  const distB = calculateDistance(
                    userLocation.lat,
                    userLocation.lng,
                    b.coordinates.lat,
                    b.coordinates.lng
                  )
                  return distA - distB
                })
                .map((location, index) => (
                  <motion.div
                    key={location.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                        selectedLocation?.id === location.id
                          ? 'border-accent shadow-md ring-2 ring-accent/20'
                          : 'border-border hover:border-accent/50'
                      }`}
                      onClick={() => setSelectedLocation(location)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg font-semibold">
                              {location.name}
                            </CardTitle>
                            <CardDescription className="text-xs mt-1">
                              {location.type === 'office' ? '🏢 Office' : '🚗 Rental Location'}
                            </CardDescription>
                          </div>
                          {userLocation && (
                            <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded">
                              {calculateDistance(
                                userLocation.lat,
                                userLocation.lng,
                                location.coordinates.lat,
                                location.coordinates.lng
                              ).toFixed(1)}{' '}
                              mi
                            </span>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin size={16} weight="bold" className="mt-0.5 text-accent flex-shrink-0" />
                          <div>
                            <div>{location.address}</div>
                            <div>{location.city}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone size={16} weight="bold" className="text-accent flex-shrink-0" />
                          <span>{location.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock size={16} weight="bold" className="text-accent flex-shrink-0" />
                          <span>{location.hours}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24 h-fit"
          >
            <Card className="overflow-hidden">
              <div className="relative w-full h-[600px] bg-muted">
                <iframe
                  title="FirstCar Locations Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=31.1,29.9,31.5,30.2&layer=mapnik&marker=${
                    selectedLocation?.coordinates.lat || 29.9602
                  },${selectedLocation?.coordinates.lng || 31.2569}`}
                ></iframe>
                
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <h4 className="font-['Outfit'] text-xl font-bold mb-2">
                    {selectedLocation?.name || 'Select a location'}
                  </h4>
                  {selectedLocation && (
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} weight="bold" />
                        <span>{selectedLocation.address}, {selectedLocation.city}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Envelope size={14} weight="bold" />
                        <span>{selectedLocation.email}</span>
                      </div>
                      <Button 
                        size="sm" 
                        className="mt-3 bg-accent hover:bg-accent/90"
                        onClick={() => {
                          window.open(
                            `https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.coordinates.lat},${selectedLocation.coordinates.lng}`,
                            '_blank'
                          )
                        }}
                      >
                        Get Directions
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
