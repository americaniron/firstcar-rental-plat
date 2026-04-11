import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { MapPin, Calendar as CalendarIcon, Clock } from '@phosphor-icons/react'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { BookingFormData } from '@/types'

interface BookingWidgetProps {
  onSearch: (data: BookingFormData) => void
}

export function BookingWidget({ onSearch }: BookingWidgetProps) {
  const [pickupLocation, setPickupLocation] = useState('')
  const [dropoffLocation, setDropoffLocation] = useState('')
  const [pickupDate, setPickupDate] = useState<Date>()
  const [dropoffDate, setDropoffDate] = useState<Date>()
  const [pickupTime, setPickupTime] = useState('10:00')
  const [dropoffTime, setDropoffTime] = useState('10:00')

  const handleSearch = () => {
    onSearch({
      pickupLocation,
      dropoffLocation,
      pickupDate,
      dropoffDate,
      pickupTime,
      dropoffTime,
    })
  }

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
      className="glass-card rounded-2xl p-8 shadow-2xl border-2 border-white/20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-white flex items-center gap-2">
            <MapPin size={16} weight="bold" className="text-accent" />
            Pickup Location
          </label>
          <Select value={pickupLocation} onValueChange={setPickupLocation}>
            <SelectTrigger id="pickup-location" className="bg-white/90 border-white/30 h-12">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cairo-airport">Cairo International Airport</SelectItem>
              <SelectItem value="maadi">Maadi</SelectItem>
              <SelectItem value="zamalek">Zamalek</SelectItem>
              <SelectItem value="downtown-cairo">Downtown Cairo</SelectItem>
              <SelectItem value="heliopolis">Heliopolis</SelectItem>
              <SelectItem value="new-cairo">New Cairo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-white flex items-center gap-2">
            <MapPin size={16} weight="bold" className="text-accent" />
            Dropoff Location
          </label>
          <Select value={dropoffLocation} onValueChange={setDropoffLocation}>
            <SelectTrigger id="dropoff-location" className="bg-white/90 border-white/30 h-12">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cairo-airport">Cairo International Airport</SelectItem>
              <SelectItem value="maadi">Maadi</SelectItem>
              <SelectItem value="zamalek">Zamalek</SelectItem>
              <SelectItem value="downtown-cairo">Downtown Cairo</SelectItem>
              <SelectItem value="heliopolis">Heliopolis</SelectItem>
              <SelectItem value="new-cairo">New Cairo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-white flex items-center gap-2">
            <CalendarIcon size={16} weight="bold" className="text-accent" />
            Pickup Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal bg-white/90 border-white/30 h-12 hover:bg-white"
              >
                <CalendarIcon size={16} weight="bold" className="mr-2" />
                {pickupDate ? format(pickupDate, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={pickupDate}
                onSelect={setPickupDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-white flex items-center gap-2">
            <Clock size={16} weight="bold" className="text-accent" />
            Pickup Time
          </label>
          <Input
            id="pickup-time"
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            className="bg-white/90 border-white/30 h-12"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-white flex items-center gap-2">
            <CalendarIcon size={16} weight="bold" className="text-accent" />
            Dropoff Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal bg-white/90 border-white/30 h-12 hover:bg-white"
              >
                <CalendarIcon size={16} weight="bold" className="mr-2" />
                {dropoffDate ? format(dropoffDate, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={dropoffDate}
                onSelect={setDropoffDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-white flex items-center gap-2">
            <Clock size={16} weight="bold" className="text-accent" />
            Dropoff Time
          </label>
          <Input
            id="dropoff-time"
            type="time"
            value={dropoffTime}
            onChange={(e) => setDropoffTime(e.target.value)}
            className="bg-white/90 border-white/30 h-12"
          />
        </div>
      </div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          size="lg"
          onClick={handleSearch}
          className="w-full mt-8 bg-gradient-to-r from-accent via-accent/90 to-accent hover:from-accent/90 hover:to-accent text-accent-foreground font-bold text-lg h-14 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          Search Available Vehicles
        </Button>
      </motion.div>
    </motion.div>
  )
}
