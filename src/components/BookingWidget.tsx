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
      transition={{ delay: 0.2 }}
      className="glass-effect rounded-2xl p-6 shadow-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
            <MapPin size={16} weight="bold" />
            Pickup Location
          </label>
          <Select value={pickupLocation} onValueChange={setPickupLocation}>
            <SelectTrigger id="pickup-location">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jfk">JFK Airport</SelectItem>
              <SelectItem value="lax">LAX Airport</SelectItem>
              <SelectItem value="ord">ORD Airport</SelectItem>
              <SelectItem value="downtown">Downtown</SelectItem>
              <SelectItem value="beach">Beach Area</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
            <MapPin size={16} weight="bold" />
            Dropoff Location
          </label>
          <Select value={dropoffLocation} onValueChange={setDropoffLocation}>
            <SelectTrigger id="dropoff-location">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jfk">JFK Airport</SelectItem>
              <SelectItem value="lax">LAX Airport</SelectItem>
              <SelectItem value="ord">ORD Airport</SelectItem>
              <SelectItem value="downtown">Downtown</SelectItem>
              <SelectItem value="beach">Beach Area</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
            <CalendarIcon size={16} weight="bold" />
            Pickup Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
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
          <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
            <Clock size={16} weight="bold" />
            Pickup Time
          </label>
          <Input
            id="pickup-time"
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
            <CalendarIcon size={16} weight="bold" />
            Dropoff Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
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
          <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
            <Clock size={16} weight="bold" />
            Dropoff Time
          </label>
          <Input
            id="dropoff-time"
            type="time"
            value={dropoffTime}
            onChange={(e) => setDropoffTime(e.target.value)}
          />
        </div>
      </div>

      <Button
        size="lg"
        onClick={handleSearch}
        className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base h-12"
      >
        Search Available Vehicles
      </Button>
    </motion.div>
  )
}
